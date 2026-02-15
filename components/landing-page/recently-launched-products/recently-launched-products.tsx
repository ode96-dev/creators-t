import SectionHeader from "@/components/shared/section-header";
import React from "react";
import ProductCard from "../../products/product-card";
import EmptyState from "@/components/shared/empty-state";
import { getRecentlyLaunchedProducts } from "@/lib/products/products-select";

const RecentlyLaunchedProducts = async () => {
  const recentlyLaunchedProducts = await getRecentlyLaunchedProducts();

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <SectionHeader
            title={"Recently Launched Products"}
            description="Discover the latest products from our community"
          />
        </div>
        {recentlyLaunchedProducts.length > 0 ? (
          <div className="grid grid-cols-1- md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentlyLaunchedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            message={
              "No products launched in the last week. Check back soon for new launches."
            }
          />
        )}
      </div>
    </section>
  );
};

export default RecentlyLaunchedProducts;
