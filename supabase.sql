-- غيّر الإيميل ده لإيميل المدير في السطرين قبل التشغيل
create table if not exists kufta_menu (id int primary key, data jsonb not null);
alter table kufta_menu enable row level security;
create policy "kufta read" on kufta_menu for select using (true);
create policy "kufta admin" on kufta_menu for all to authenticated using (auth.jwt()->>'email'='admin@example.com') with check (auth.jwt()->>'email'='admin@example.com');
insert into storage.buckets (id,name,public) values ('kufta-images','kufta-images',true) on conflict do nothing;
create policy "kufta upload" on storage.objects for insert to authenticated with check (bucket_id='kufta-images' and auth.jwt()->>'email'='admin@example.com');
