"use server";

import { db } from "@/db";
import { years, categories, contentItems } from "@/db/schema";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

async function requireAuth() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    throw new Error("Unauthorized");
  }
}

export async function addYearAction(formData: FormData) {
  await requireAuth();
  const year = parseInt(formData.get("year") as string);
  const headline = formData.get("headline") as string;
  const atmosphere = formData.get("atmosphere") as string;
  
  await db.insert(years).values({ year, headline, atmosphere });
  revalidatePath("/admin/dashboard");
}

export async function addCategoryAction(formData: FormData) {
  await requireAuth();
  const id = formData.get("id") as string;
  const label = formData.get("label") as string;
  const shortLabel = formData.get("shortLabel") as string;
  const lead = formData.get("lead") as string;

  await db.insert(categories).values({ id, label, shortLabel, lead });
  revalidatePath("/admin/dashboard");
}

export async function addContentItemAction(formData: FormData) {
  await requireAuth();
  const id = formData.get("id") as string;
  const yearId = parseInt(formData.get("yearId") as string);
  const categoryId = formData.get("categoryId") as string;
  const title = formData.get("title") as string;
  const summary = formData.get("summary") as string;
  const detail = formData.get("detail") as string;
  const meta = formData.get("meta") as string;
  const accent = formData.get("accent") as string;
  const tone = formData.get("tone") as string;
  const imageUrl = formData.get("imageUrl") as string | null;

  await db.insert(contentItems).values({
    id, yearId, categoryId, title, summary, detail, meta, accent, tone, imageUrl
  });
  revalidatePath("/admin/dashboard");
  revalidatePath("/");
}
