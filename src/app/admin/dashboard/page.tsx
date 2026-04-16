import { db } from "@/db";
import { years, categories } from "@/db/schema";
import { AdminForms } from "@/components/admin/AdminForms";

export default async function AdminDashboard() {
  const dbYears = await db.select().from(years);
  const dbCats = await db.select().from(categories);

  return <AdminForms dbYears={dbYears} dbCats={dbCats} />;
}
