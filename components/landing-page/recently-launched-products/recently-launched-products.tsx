import SectionHeader from "@/components/shared/section-header";
import { getRecentlyLaunchedProducts } from "@/lib/products/products-select";
import RecentlyLaunchedProduct from "./recently-launched-product";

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
        <RecentlyLaunchedProduct allProducts={recentlyLaunchedProducts} />
      </div>
    </section>
  );
};

export default RecentlyLaunchedProducts;
