import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error("Missing SUPABASE env vars. Check .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function ensureOrg() {
  const { data: existing } = await supabase.from("organizations").select("id").limit(1);
  if (existing && existing.length > 0) {
    return existing[0].id;
  }
  const { data, error } = await supabase
    .from("organizations")
    .insert({ name: "Northwind Manufacturing" })
    .select("id")
    .single();
  if (error) throw error;
  return data.id;
}

async function ensureSite(organizationId) {
  const { data: existing } = await supabase.from("sites").select("id").limit(1);
  if (existing && existing.length > 0) {
    return existing[0].id;
  }
  const { data, error } = await supabase
    .from("sites")
    .insert({ organization_id: organizationId, name: "Pune Plant 1", location: "Pune, IN" })
    .select("id")
    .single();
  if (error) throw error;
  return data.id;
}

async function ensureDemoUser(organizationId) {
  const email = "demo@smartqms.io";
  const password = "DemoPass123!";
  let userId;
  try {
    const { data } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    userId = data.user?.id;
  } catch {
    userId = null;
  }
  if (!userId) {
    const { data } = await supabase.auth.admin.listUsers();
    userId = data.users.find((user) => user.email === email)?.id;
  }
  if (userId) {
    await supabase.from("profiles").upsert({
      id: userId,
      organization_id: organizationId,
      full_name: "Quality Admin",
      role: "admin",
    });
  }
}

async function seedTable(table, rows) {
  const { data: existing } = await supabase.from(table).select("id").limit(1);
  if (existing && existing.length > 0) return;
  const { error } = await supabase.from(table).insert(rows);
  if (error) throw error;
}

async function main() {
  const organizationId = await ensureOrg();
  const siteId = await ensureSite(organizationId);
  await ensureDemoUser(organizationId);

  await seedTable("documents", [
    {
      organization_id: organizationId,
      site_id: siteId,
      title: "SOP-101 Incoming Inspection",
      status: "approved",
      owner: "Anita Shah",
      data: { version: "2.3", category: "SOP" },
    },
  ]);

  await seedTable("nonconformances", [
    {
      organization_id: organizationId,
      site_id: siteId,
      title: "NC-042 Dimensional mismatch",
      status: "open",
      owner: "Ravi Mehta",
      severity: "high",
      data: { root_cause: "Fixture wear", action: "Replace jig" },
    },
  ]);

  await seedTable("audits", [
    {
      organization_id: organizationId,
      site_id: siteId,
      title: "ISO 9001 Internal Audit Q1",
      status: "planned",
      owner: "Sara Khan",
      data: { scope: "Assembly line 2", date: "2026-03-20" },
    },
  ]);

  await seedTable("incidents", [
    {
      organization_id: organizationId,
      site_id: siteId,
      title: "Near-miss forklift",
      status: "reported",
      owner: "Arjun Patel",
      severity: "medium",
      data: { location: "Dock 3", impact: "None" },
    },
  ]);

  await seedTable("inspections", [
    {
      organization_id: organizationId,
      site_id: siteId,
      title: "Daily Safety Walk",
      status: "open",
      owner: "Neha Rao",
      data: { checklist: "Line A PPE, Guards, Spill kits" },
    },
  ]);

  await seedTable("training_records", [
    {
      organization_id: organizationId,
      title: "Forklift Refresher Training",
      status: "assigned",
      owner: "HR Team",
      data: { trainee: "Vikram Singh", expires_on: "2026-09-01" },
    },
  ]);

  await seedTable("risk_assessments", [
    {
      organization_id: organizationId,
      site_id: siteId,
      title: "Laser Cutter Risk Review",
      status: "open",
      owner: "EHS Team",
      severity: "high",
      data: { likelihood: 3, impact: 4 },
    },
  ]);

  await seedTable("suppliers", [
    {
      organization_id: organizationId,
      name: "Precision Parts Co.",
      status: "active",
      owner: "Supply Team",
      data: { rating: "A" },
    },
  ]);

  await seedTable("compliance_items", [
    {
      organization_id: organizationId,
      title: "Fire NOC Renewal",
      status: "scheduled",
      owner: "Compliance",
      due_date: "2026-04-15",
      data: { authority: "Local Fire Dept" },
    },
  ]);

  await seedTable("change_requests", [
    {
      organization_id: organizationId,
      title: "Change packaging supplier",
      status: "proposed",
      owner: "Operations",
      data: { impact: "Low", reason: "Cost reduction" },
    },
  ]);

  await seedTable("kpis", [
    {
      organization_id: organizationId,
      title: "Defect Rate",
      status: "active",
      data: { value: "1.8%", target: "1.5%" },
    },
  ]);

  await seedTable("notifications", [
    {
      organization_id: organizationId,
      title: "Audit scheduled for Mar 20",
      status: "unread",
      owner: "Sara Khan",
      data: { type: "audit" },
    },
  ]);

  console.log("Seed complete");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
