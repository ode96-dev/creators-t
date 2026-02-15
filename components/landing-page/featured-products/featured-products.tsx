import ButtonLink from "@/components/shared/button-link";
import SectionHeader from "@/components/shared/section-header";
import React from "react";
import ProductCard from "../../products/product-card";
import EmptyState from "@/components/shared/empty-state";
import { getFeaturedProducts } from "@/lib/products/products-select";

const FeaturedProducts = async () => {
  const featuredProductsData = await getFeaturedProducts();
  return (
    <section className="py-20 bg-muted-20" id="featured">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <SectionHeader
            title={"Featured Today"}
            description="Top picks from our community this week"
          />
          <ButtonLink
            size={"sm"}
            className={"hidden sm:flex"}
            link={"/explore"}
            linkText={"View All"}
          />
        </div>
        {featuredProductsData.length > 0 ? (
          <div className="grid grid-cols-1- md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProductsData.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState message={"No products featured."} />
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
