import ProductCard from "@/components/products/product-card";
import StatusCard from "@/components/products/status-card";
import EmptyState from "@/components/shared/empty-state";
import SectionHeader from "@/components/shared/section-header";
import { getAllProducts } from "@/lib/products/products-select";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React from "react";

const AdminPage = async () => {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const response = await clerkClient();

  const user = await response.users.getUser(userId!);

  const metadata = user.publicMetadata;
  const isAdmin = metadata?.isAdmin === true;

  if (!isAdmin) {
    redirect("/");
  }

  const allProducts = await getAllProducts();
  const approvedProducts = allProducts.filter(
    (product) => product.status === "approved",
  );
  const pendingProducts = allProducts.filter(
    (product) => product.status === "pending",
  );
  const rejectedProducts = allProducts.filter(
    (product) => product.status === "rejected",
  );

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionHeader
            title={"Admin Dashboard"}
            description={"Review and manage submitted products"}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatusCard
            label="Total Products"
            count={allProducts.length}
            color="neutral"
          />
          <StatusCard
            label="Pending"
            count={pendingProducts.length}
            color="amber"
          />
          <StatusCard
            label="Accepted"
            count={approvedProducts.length}
            color="emerald"
          />
          <StatusCard
            label="Rejected"
            count={rejectedProducts.length}
            color="rose"
          />
        </div>
        <section className="my-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              Pending Products ({pendingProducts.length})
            </h2>
          </div>
          <div className="space-y-4">
            {pendingProducts.length === 0 && (
              <EmptyState message="No pending products to review" />
            )}
            {pendingProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isAdmin={isAdmin}
              />
            ))}
          </div>
        </section>
        <section className="my-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              Rejected Products ({rejectedProducts.length})
            </h2>
          </div>
          <div className="space-y-4">
            {rejectedProducts.length === 0 && (
              <EmptyState message="No rejected products on the platform" />
            )}
            {rejectedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isAdmin={isAdmin}
              />
            ))}
          </div>
        </section>
        <section className="my-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">All Products</h2>
          </div>
          <div className="space-y-4">
            {approvedProducts.length === 0 && (
              <EmptyState message="No products on the platform" />
            )}
            {approvedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isAdmin={isAdmin}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminPage;
