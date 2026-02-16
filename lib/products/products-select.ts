import { db } from "@/db";
import { products } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { and, count, desc, eq, gte } from "drizzle-orm";

export async function getFeaturedProducts() {
    const productData = await db
        .select()
        .from(products)
        .where(and(eq(products.status, "approved"), gte(products.voteCount, 50)))
        .orderBy(desc(products.voteCount));

    return productData;
}

export async function getRecentlyLaunchedProducts() {
    const productData = await getFeaturedProducts();

    return productData.filter((product) => product.createdAt);
}

export async function getProducts() {
    const productData = await db
        .select()
        .from(products)
        .where(eq(products.status, "approved"))
        .orderBy(desc(products.voteCount));

    return productData;
}

export async function getAllProducts() {
    const productData = await db
        .select()
        .from(products)

    return productData;
}

export async function getProductBySlug(slug: string) {
    const product = await db
        .select()
        .from(products)
        .where(eq(products.slug, slug));

    return product?.[0] ?? null
}


export const getProductStats = async () => {
    try {
        const { userId, orgId } = await auth();

        if (!userId || !orgId) {
            throw new Error("Unauthorized");
        }

        const [all, pending, accepted, rejected] = await Promise.all([
            db.select({ value: count() }).from(products),
            db.select({ value: count() }).from(products).where(eq(products.status, "pending")),
            db.select({ value: count() }).from(products).where(eq(products.status, "accepted")),
            db.select({ value: count() }).from(products).where(eq(products.status, "rejected")),
        ]);

        return {
            total: all[0].value,
            pending: pending[0].value,
            accepted: accepted[0].value,
            rejected: rejected[0].value,
        };
    } catch (error) {
        console.error("Failed to fetch product stats:", error);
        return { total: 0, pending: 0, accepted: 0, rejected: 0 };
    }
};