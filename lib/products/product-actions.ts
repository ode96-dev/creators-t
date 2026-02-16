"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { productSchema } from "./product-validation";
import { db } from "@/db";
import { products } from "@/db/schema";
import z from "zod";
import { FormState } from "@/types/form-state";
import { eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function addProductAction(
    prevState: FormState,
    formData: FormData,
): Promise<FormState> {
    try {
        const { userId, orgId } = await auth();
        const user = await currentUser();
        const userEmail = user?.emailAddresses?.[0].emailAddress || "anonymous";

        if (!userId) {
            return {
                success: false,
                message: "You must be signed in to submit .",
            };
        }

        if (!orgId) {
            return {
                success: false,
                message: "You must be a member of an organization to submit a product.",
            };
        }

        const rawFormData = Object.fromEntries(formData.entries());

        const validatedData = productSchema.safeParse(rawFormData);

        if (!validatedData.success) {
            return {
                success: false,
                errors: validatedData.error.flatten().fieldErrors,
                message: "Invalid Data.",
            };
        }

        const { name, slug, tagline, description, websiteUrl, tags } =
            validatedData.data;

        const tagsArray = tags ? tags.filter((tag) => typeof tag === "string") : [];

        await db.insert(products).values({
            name,
            slug,
            tagline,
            description,
            websiteUrl,
            tags: tagsArray,
            status: "pending",
            submittedBy: userEmail,
            organizationId: orgId,
            userId,
        });

        return {
            success: true,
            message: "Product submitted successfully",
        };
    } catch (error) {
        if (error instanceof z.ZodError) {
            return {
                success: false,
                errors: error.flatten().fieldErrors,
                message: "validation failed. please check the form.",
            };
        }

        return {
            success: false,
            errors: {} as Record<string, string[]>,
            message: "Failed to submit product.",
        };
    }
}

export const voteProduct = async (productId: number, direction: "up" | "down") => {
    try {
        const { userId, orgId } = await auth();

        if (!userId || !orgId) {
            return {
                success: false,
                message: "You must be signed in with an organization to vote.",
            };
        }

        const change = direction === "up" ? 1 : -1;

        await db
            .update(products)
            .set({
                voteCount: sql`GREATEST(0, ${products.voteCount} + ${change})`
            })
            .where(eq(products.id, productId));

        // Purge the cache so the UI updates
        revalidatePath("/");
        revalidatePath("/explore");

        return {
            success: true,
            message: direction === "up" ? "Upvoted!" : "Downvoted!",
        };
    } catch (error) {
        console.error(error);
        return {
            success: false,
            message: "Failed to process vote.",
        };
    }
};

export const approveProduct = async (id: number) => {
    try {
        await db
            .update(products)
            .set({
                status: 'approved',
                approvedAt: new Date()
            })
            .where(eq(products.id, id));

        revalidatePath('/admin');
        revalidatePath('/explore');

        return {
            success: true,
            message: "Product approved and timestamped successfully"
        };
    } catch {
        return {
            success: false,
            message: "Failed to approve product"
        };
    }
}

export const rejectProduct = async (id: number) => {
    try {
        const { userId } = await auth();
        if (!userId) return { success: false, message: "Unauthorized" };

        await db
            .update(products)
            .set({
                status: 'rejected',
            })
            .where(eq(products.id, id));

        revalidatePath('/admin');
        revalidatePath('/explore');

        return {
            success: true,
            message: "Product rejected successfully"
        };
    } catch {
        return { success: false, message: "Failed to reject product" };
    }
}

export const deleteProduct = async (id: number) => {
    await db.delete(products).where(eq(products.id, id));
    revalidatePath('/admin');
    return { success: true, message: "Deleted Successfully" };
}
