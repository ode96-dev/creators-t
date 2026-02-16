import ProductSubmitForm from "@/components/products/product-submit-form";
import SectionHeader from "@/components/shared/section-header";
import React from "react";

const SubmitProductPage = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={"Submit your Product"}
          description={"Share your product with the community"}
        />
        <div className="max-w-2xl mx-auto">
          <ProductSubmitForm />
        </div>
      </div>
    </section>
  );
};

export default SubmitProductPage;
