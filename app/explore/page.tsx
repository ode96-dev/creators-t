import ProductsExplorer from "@/components/landing-page/featured-products/product-explorer";
import SectionHeader from "@/components/shared/section-header";
import { getProducts } from "@/lib/products/products-select";
import React from "react";

const ExplorePage = async () => {
  const products = await getProducts();
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={"Explore Page"}
          description={"Discover all products shared by our community"}
        />

        <ProductsExplorer products={products} />
      </div>
    </div>
  );
};

export default ExplorePage;
