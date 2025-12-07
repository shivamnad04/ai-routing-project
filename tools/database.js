import { query } from "@/lib/db.js";

export async function handleDatabase(params) {
  const type = params.type;
  const amount = params.amount || null;

  // Count employees joined last month
  if (type === "count_joined_last_month") {
    const now = new Date();
    const firstDayThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDayLastMonth = new Date(firstDayThisMonth.getTime() - 1);
    const firstDayLastMonth = new Date(
      lastDayLastMonth.getFullYear(),
      lastDayLastMonth.getMonth(),
      1
    );

    const start = firstDayLastMonth.toISOString().slice(0, 10);
    const end = lastDayLastMonth.toISOString().slice(0, 10);

    const rows = await query(
      "SELECT COUNT(*) AS total FROM employees WHERE joined BETWEEN ? AND ?",
      [start, end]
    );

    const count = rows?.[0]?.total ?? 0;
    return { ok: true, text: `${count} employees joined last month.` };
  }

  // Orders over X amount
  if (type === "orders_over") {
    const cutoff = amount ?? 500;

    const rows = await query(
      "SELECT id, customer, total FROM orders WHERE total > ? ORDER BY total DESC",
      [cutoff]
    );

    if (!rows.length) {
      return { ok: true, text: `No orders found over $${cutoff}.` };
    }

    return {
      ok: true,
      text: `Found ${rows.length} orders over $${cutoff}.`,
    };
  }

  // Count employees (basic)
  if (type === "count_employees") {
    const rows = await query("SELECT COUNT(*) AS total FROM employees");
    const count = rows?.[0]?.total ?? 0;

    return { ok: true, text: `There are ${count} employees.` };
  }

  // DEFAULT
  return {
    ok: false,
    text: `Database tool does not recognize type '${type}'.`,
  };
}
