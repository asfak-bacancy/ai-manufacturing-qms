insert into storage.buckets (id, name, public)
values ('documents', 'documents', true)
on conflict (id) do nothing;

create policy "Documents read"
on storage.objects for select
using (bucket_id = 'documents');

create policy "Documents insert"
on storage.objects for insert
with check (bucket_id = 'documents' and auth.role() = 'authenticated');

create policy "Documents update"
on storage.objects for update
using (bucket_id = 'documents' and auth.role() = 'authenticated');

create policy "Documents delete"
on storage.objects for delete
using (bucket_id = 'documents' and auth.role() = 'authenticated');
