"use client";
import React from "react";
import { Skeleton } from "../ui/skeleton";

const ProductSkeleton = () => {
  return (
    <section className="py-20 bg-muted-20" id="featured">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="mb-12">
          <div className="flex items-center justify-between mb-3 gap-2">
            <Skeleton className="size-6" />
            <Skeleton className="h-9 w-64" />
          </div>
          <Skeleton className="h-7 w-96" />
        </div>
        <div className="grid grid-cols-1- md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="border rounded-lg p-6 min-h-45">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-1">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-6 w-full" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSkeleton;
