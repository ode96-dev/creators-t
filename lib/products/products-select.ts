import { db } from "@/db";
import { products } from "@/db/schema";
import { Product } from "@/types/product";
import { and, desc, eq, gte } from "drizzle-orm";

export async function getFeaturedProducts() {
    const productData = await db
        .select()
        .from(products)
        .where(
            and(
                eq(products.status, "approved"),
                gte(products.voteCount, 100)
            ))
        .orderBy(desc(products.voteCount));

    return productData;
}


export async function getRecentlyLaunchedProducts() {
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)

    const productData = await getFeaturedProducts()

    const recentlyLaunchedProducts = productData.filter((product) => product.createdAt && new Date(product.createdAt.toISOString()) >= oneWeekAgo)

    return recentlyLaunchedProducts;
}
