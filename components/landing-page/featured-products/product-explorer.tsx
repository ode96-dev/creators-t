"use client";

import ProductCard from "@/components/products/product-card";
import EmptyState from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";
import { ClockIcon, TrendingUpIcon, ChevronDownIcon } from "lucide-react";
import React, { useState, useMemo } from "react";
import { cn } from "@/lib/utils";

type Product = InferSelectModel<typeof products>;
type SortOption = "trending" | "recent";

const ITEMS_PER_PAGE = 6;

const ProductsExplorer = ({ products }: { products: Product[] }) => {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("trending");

  const processedProducts = useMemo(() => {
    let result = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    if (sortBy === "trending") {
      result = [...result].sort(
        (a, b) => (b.voteCount ?? 0) - (a.voteCount ?? 0),
      );
    } else if (sortBy === "recent") {
      result = [...result].sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      });
    }

    return result;
  }, [products, searchQuery, sortBy]);

  const visibleProducts = processedProducts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  const hasMore = visibleCount < processedProducts.length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(ITEMS_PER_PAGE);
            }}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={sortBy === "trending" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("trending")}
            className={cn(
              sortBy === "trending" && "bg-primary text-primary-foreground",
            )}
          >
            <TrendingUpIcon className="size-4 mr-2" />
            Trending
          </Button>
          <Button
            variant={sortBy === "recent" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("recent")}
            className={cn(
              sortBy === "recent" && "bg-primary text-primary-foreground",
            )}
          >
            <ClockIcon className="size-4 mr-2" />
            Recent
          </Button>
        </div>
      </div>

      {visibleProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-12 flex flex-col items-center gap-4">
              <p className="text-sm text-muted-foreground">
                Showing {visibleProducts.length} of {processedProducts.length}{" "}
                products
              </p>
              <Button
                onClick={handleLoadMore}
                variant="secondary"
                className="min-w-50"
              >
                Load More
                <ChevronDownIcon className="size-4 ml-2" />
              </Button>
            </div>
          )}
        </>
      ) : (
        <EmptyState
          message={
            searchQuery
              ? "No products match your search."
              : "No products featured."
          }
        />
      )}
    </div>
  );
};

export default ProductsExplorer;
