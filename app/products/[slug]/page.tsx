import VotingButtons from "@/components/products/voting-buttons";
import SectionHeader from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProductBySlug, getProducts } from "@/lib/products/products-select";
import {
  ArrowLeftIcon,
  CalendarIcon,
  ExternalLinkIcon,
  Star,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const generateStaticParams = async () => {
  const products = await getProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
};

const ProductDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const {
    name,
    tagline,
    description,
    websiteUrl,
    tags,
    voteCount,
    id,
    createdAt,
    submittedBy,
  } = product;

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/explore`}
          className="inline-flex gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeftIcon className="size-5" />
          Back to Explore
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-start gap-6">
              <div className="flex-1 min-w-0">
                <SectionHeader title={name} description={tagline ?? ""} />
              </div>
              <div className="flex flex-wrap gap-2">
                {tags?.map((tag) => (
                  <Badge key={tag} variant={"destructive"}>
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <h2 className="text-xl font-semibold mb-4">About</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {description}
              </p>
            </div>

            <div className="border rounded-lg p-6 bg-primary/10">
              <h2 className="text-lg font-semibold mb-4">Product Details</h2>
              <div className="space-y-3">
                {[
                  {
                    label: "Launched:",
                    value: createdAt
                      ? new Date(createdAt).toLocaleDateString()
                      : "Recently",
                    icon: CalendarIcon,
                  },
                  {
                    label: "Submitted by:",
                    value: submittedBy || "Anonymous",
                    icon: UserIcon,
                  },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3 text-sm">
                    {Icon && <Icon className="size-4 text-muted-foreground" />}
                    <span className="text-muted-foreground font-medium">
                      {label}
                    </span>
                    <span className="text-muted-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="border rounded-sm p-6 bg-background">
                <div className="text-center mb-6">
                  <p className="text-sm text-muted-foreground mb-4">
                    Support this product
                  </p>
                  <div className="flex justify-center">
                    <VotingButtons voteCount={voteCount} productId={id} />
                  </div>
                </div>

                {voteCount > 100 && (
                  <div className="pt-6 border-t">
                    <Badge
                      className="w-full justify-center py-2"
                      variant="destructive"
                    >
                      <Star className="size-3 mr-2 fill-current" /> Featured
                    </Badge>
                  </div>
                )}
              </div>

              {websiteUrl && (
                <Button
                  asChild
                  className="w-full rounded-lg h-12"
                  variant={"destructive"}
                >
                  <Link
                    href={websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Website <ExternalLinkIcon className="size-4 ml-2" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
