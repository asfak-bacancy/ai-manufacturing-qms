create extension if not exists "pgcrypto";

create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz default now()
);

create table if not exists sites (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  name text not null,
  status text default 'active',
  location text,
  created_at timestamptz default now()
);

create table if not exists departments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  name text not null,
  created_at timestamptz default now()
);

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  organization_id uuid references organizations(id) on delete set null,
  full_name text,
  role text default 'member',
  created_at timestamptz default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  name text not null,
  status text default 'active',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists processes (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  name text not null,
  status text default 'active',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  site_id uuid references sites(id) on delete set null,
  title text not null,
  status text default 'draft',
  owner text,
  priority text,
  due_date date,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists nonconformances (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  site_id uuid references sites(id) on delete set null,
  title text not null,
  status text default 'open',
  owner text,
  severity text,
  due_date date,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists corrective_actions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  nonconformance_id uuid references nonconformances(id) on delete cascade,
  title text not null,
  status text default 'open',
  owner text,
  due_date date,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists audits (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  site_id uuid references sites(id) on delete set null,
  title text not null,
  status text default 'planned',
  owner text,
  due_date date,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists audit_findings (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  audit_id uuid references audits(id) on delete cascade,
  title text not null,
  status text default 'open',
  severity text,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists training_records (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text not null,
  status text default 'assigned',
  owner text,
  due_date date,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists certifications (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text not null,
  status text default 'active',
  owner text,
  due_date date,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists incidents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  site_id uuid references sites(id) on delete set null,
  title text not null,
  status text default 'reported',
  owner text,
  severity text,
  due_date date,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists investigations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  incident_id uuid references incidents(id) on delete cascade,
  title text not null,
  status text default 'open',
  owner text,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists risk_assessments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  site_id uuid references sites(id) on delete set null,
  title text not null,
  status text default 'open',
  severity text,
  owner text,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists suppliers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  name text not null,
  status text default 'active',
  owner text,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists supplier_evaluations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  supplier_id uuid references suppliers(id) on delete cascade,
  title text not null,
  status text default 'open',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists compliance_items (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text not null,
  status text default 'scheduled',
  due_date date,
  owner text,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists inspections (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  site_id uuid references sites(id) on delete set null,
  title text not null,
  status text default 'open',
  owner text,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists change_requests (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text not null,
  status text default 'proposed',
  owner text,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists complaints (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text not null,
  status text default 'open',
  owner text,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists assets (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  name text not null,
  status text default 'active',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists equipment (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  name text not null,
  status text default 'active',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists calibrations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  equipment_id uuid references equipment(id) on delete set null,
  title text not null,
  status text default 'scheduled',
  due_date date,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists chemicals (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  name text not null,
  status text default 'active',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists environmental_readings (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  site_id uuid references sites(id) on delete set null,
  title text not null,
  status text default 'logged',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists spc_records (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text not null,
  status text default 'ok',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists workflows (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text not null,
  status text default 'active',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text not null,
  status text default 'unread',
  owner text,
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists kpis (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text not null,
  status text default 'active',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists metrics (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  title text not null,
  status text default 'recorded',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references organizations(id) on delete cascade,
  name text not null,
  status text default 'active',
  data jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

alter table organizations enable row level security;
alter table sites enable row level security;
alter table departments enable row level security;
alter table profiles enable row level security;
alter table products enable row level security;
alter table processes enable row level security;
alter table documents enable row level security;
alter table nonconformances enable row level security;
alter table corrective_actions enable row level security;
alter table audits enable row level security;
alter table audit_findings enable row level security;
alter table training_records enable row level security;
alter table certifications enable row level security;
alter table incidents enable row level security;
alter table investigations enable row level security;
alter table risk_assessments enable row level security;
alter table suppliers enable row level security;
alter table supplier_evaluations enable row level security;
alter table compliance_items enable row level security;
alter table inspections enable row level security;
alter table change_requests enable row level security;
alter table complaints enable row level security;
alter table assets enable row level security;
alter table equipment enable row level security;
alter table calibrations enable row level security;
alter table chemicals enable row level security;
alter table environmental_readings enable row level security;
alter table spc_records enable row level security;
alter table workflows enable row level security;
alter table notifications enable row level security;
alter table kpis enable row level security;
alter table metrics enable row level security;
alter table customers enable row level security;

create policy "Authenticated access" on organizations for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on sites for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on departments for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on profiles for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on products for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on processes for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on documents for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on nonconformances for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on corrective_actions for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on audits for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on audit_findings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on training_records for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on certifications for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on incidents for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on investigations for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on risk_assessments for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on suppliers for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on supplier_evaluations for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on compliance_items for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on inspections for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on change_requests for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on complaints for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on assets for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on equipment for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on calibrations for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on chemicals for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on environmental_readings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on spc_records for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on workflows for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on notifications for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on kpis for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on metrics for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Authenticated access" on customers for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
