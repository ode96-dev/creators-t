"use client";

import ProductCard from "@/components/products/product-card";
import EmptyState from "@/components/shared/empty-state";
import { products } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";
import React, { useMemo } from "react";

type Product = InferSelectModel<typeof products>;

const RecentlyLaunchedProduct = ({
  allProducts,
}: {
  allProducts: Product[];
}) => {
  // Perform the "Last 7 Days" filter on the client
  const recentlyLaunchedProducts = useMemo(() => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    return allProducts.filter((product) => {
      if (!product.createdAt) return false;
      return new Date(product.createdAt) >= oneWeekAgo;
    });
  }, [allProducts]);

  return (
    <>
      {recentlyLaunchedProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentlyLaunchedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState message="No products launched in the last week. Check back soon for new launches." />
      )}
    </>
  );
};

export default RecentlyLaunchedProduct;
