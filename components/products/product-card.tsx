"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { products } from "@/db/schema";
import { cn } from "@/lib/utils";
import { InferSelectModel } from "drizzle-orm";
import { ChevronUpIcon, Star } from "lucide-react";
import Link from "next/link";

type Product = InferSelectModel<typeof products>;

const ProductCard = ({ product }: { product: Product }) => {
  const hasVoted = false;

  const tagCount = product.tags?.length || 0;

  return (
    <Card className="group relative flex flex-col overflow-hidden border-border/50 bg-card transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-primary/20">
      <Link
        href={`/products/${product.id}`}
        className="absolute inset-0 z-0"
        aria-label={`View ${product.name}`}
      />

      {product.voteCount > 100 && (
        <div className="absolute right-0 top-0 z-20">
          <div className="flex items-center gap-1 rounded-bl-xl bg-amber-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-amber-600 border-l border-b border-amber-500/10">
            <Star className="size-3 fill-current" />
            <span>Featured</span>
          </div>
        </div>
      )}

      <CardHeader className="flex-1 pb-4 pt-6 relative z-10">
        <div className="flex items-start gap-5">
          <div className="relative z-30">
            <Button
              variant="outline"
              className={cn(
                "flex h-auto flex-col items-center gap-0.5 px-3 py-2 transition-all duration-300 hover:border-primary/50",
                hasVoted
                  ? "bg-primary/5 border-primary/40 text-primary"
                  : "bg-background text-muted-foreground hover:text-primary",
              )}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <ChevronUpIcon
                className={cn(
                  "size-5 transition-transform group-hover/btn:-translate-y-0.5",
                  hasVoted && "fill-current",
                )}
              />
              <span className="text-xs font-bold tabular-nums">
                {product.voteCount}
              </span>
            </Button>
          </div>

          <div className="flex-1 min-w-0">
            <CardTitle className="text-[1.1rem] font-bold tracking-tight text-foreground/90 group-hover:text-primary transition-colors duration-300 line-clamp-1">
              {product.name}
            </CardTitle>

            <CardDescription className="mt-1.5 text-sm leading-relaxed line-clamp-2 text-muted-foreground/80 font-medium">
              {product.description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardFooter className="relative z-10 flex items-center justify-between pt-0 pb-5 px-6">
        <div className="flex flex-wrap gap-1.5">
          {product.tags?.slice(0, 2).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="rounded-full border-transparent px-2.5 py-0 text-[10px] font-bold bg-secondary/60 text-secondary-foreground"
            >
              {tag}
            </Badge>
          ))}
          {tagCount > 2 && (
            <span className="text-[10px] font-bold text-muted-foreground/50 self-center px-1">
              +{tagCount - 2}
            </span>
          )}
        </div>

        <div className="text-[10px] font-bold uppercase tracking-widest text-primary opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
          View Project →
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
