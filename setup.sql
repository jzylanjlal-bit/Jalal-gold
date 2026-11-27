-- JALAL GOLD PRO AI — إعداد قاعدة البيانات (Supabase)
-- الصق هذا الملف كاملاً في: SQL Editor ثم اضغط Run

create table public.site_config (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}',
  updated_at timestamptz default now()
);

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  name text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  is_admin boolean not null default false,
  created_at timestamptz default now()
);

create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
$$;

alter table public.site_config enable row level security;
alter table public.profiles enable row level security;

create policy "cfg read" on public.site_config for select using (true);
create policy "cfg admin insert" on public.site_config for insert with check (public.is_admin());
create policy "cfg admin update" on public.site_config for update using (public.is_admin()) with check (public.is_admin());

create policy "profile read" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profile admin update" on public.profiles for update using (public.is_admin()) with check (public.is_admin());

-- إنشاء ملف تعريف تلقائي عند كل تسجيل جديد (الحالة: pending)
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'name', ''));
  return new;
end $$;

create trigger on_auth_user_created
after insert on auth.users for each row execute function public.handle_new_user();

-- مخزن صور الشعار
insert into storage.buckets (id, name, public) values ('logos', 'logos', true) on conflict do nothing;
create policy "logos read" on storage.objects for select using (bucket_id = 'logos');
create policy "logos admin write" on storage.objects for insert with check (bucket_id = 'logos' and public.is_admin());

-- إشعارات لحظية للمدير عند وصول طلب جديد
alter publication supabase_realtime add table public.profiles;

-- ===== بعد أن تسجّل حسابك في الموقع، شغّل هذا السطر مرة واحدة (غيّر الإيميل) =====
-- update public.profiles set is_admin = true, status = 'approved' where email = 'ضع-ايميلك-هنا';
