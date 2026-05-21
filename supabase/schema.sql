create extension if not exists pgcrypto;

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  service text not null,
  stylist text not null,
  appointment_date date not null,
  appointment_time time not null,
  message text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price numeric(10, 2) not null,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.stylists (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  experience text not null,
  specialization text not null,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  rating numeric(2, 1) not null check (rating >= 1 and rating <= 5),
  message text not null,
  image_url text,
  created_at timestamptz not null default now()
);

alter table public.appointments enable row level security;
alter table public.inquiries enable row level security;
alter table public.services enable row level security;
alter table public.stylists enable row level security;
alter table public.testimonials enable row level security;

drop policy if exists "Anyone can request appointments" on public.appointments;
create policy "Anyone can request appointments"
on public.appointments for insert
with check (true);

drop policy if exists "Anyone can send inquiries" on public.inquiries;
create policy "Anyone can send inquiries"
on public.inquiries for insert
with check (true);

drop policy if exists "Public can read active services" on public.services;
create policy "Public can read active services"
on public.services for select
using (is_active = true);

drop policy if exists "Public can read active stylists" on public.stylists;
create policy "Public can read active stylists"
on public.stylists for select
using (is_active = true);

drop policy if exists "Public can read testimonials" on public.testimonials;
create policy "Public can read testimonials"
on public.testimonials for select
using (true);

grant usage on schema public to anon, authenticated;
grant insert on public.appointments to anon, authenticated;
grant insert on public.inquiries to anon, authenticated;
grant select on public.services to anon, authenticated;
grant select on public.stylists to anon, authenticated;
grant select on public.testimonials to anon, authenticated;

insert into public.services (name, description, price, image_url, is_active)
values
  ('Hair Styling', 'Editorial blowouts, sculpted waves, and red-carpet finishing tailored to your face shape.', 85, 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80', true),
  ('Hair Coloring', 'Dimensional balayage, glossing, global color, and corrective luxury color rituals.', 140, 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=80', true),
  ('Bridal Makeup', 'Camera-ready bridal beauty with skin prep, long-wear artistry, and veil-ready detailing.', 220, 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80', true),
  ('Facial & Spa', 'Luminous skin therapy using deep cleansing, massage, masks, and restorative aromatics.', 110, 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80', true),
  ('Nail Art', 'Minimal chrome, hand-painted detail, gel extensions, and occasion-ready nail couture.', 65, 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80', true),
  ('Hair Treatment', 'Bond repair, keratin smoothing, scalp rituals, and shine services for healthier hair.', 125, 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80', true)
on conflict do nothing;

insert into public.stylists (name, role, experience, specialization, image_url, is_active)
values
  ('Elena Voss', 'Creative Color Director', '12 years', 'Balayage, glossing, couture color', 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80', true),
  ('Mira Kapoor', 'Bridal Beauty Artist', '10 years', 'Bridal makeup, luminous skin, hair setting', 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=900&q=80', true),
  ('Noah Sterling', 'Master Hair Architect', '14 years', 'Precision cuts, blowouts, editorial styling', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80', true),
  ('Amara Chen', 'Skin & Spa Specialist', '9 years', 'Facials, scalp care, glow rituals', 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=900&q=80', true)
on conflict do nothing;

insert into public.testimonials (client_name, rating, message, image_url)
values
  ('Ava Laurent', 5.0, 'Aura made my wedding morning feel calm, private, and unbelievably polished. The makeup lasted through twelve hours of photos.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80'),
  ('Sophia Bennett', 5.0, 'The color consultation felt like a luxury fashion fitting. My balayage is soft, glossy, and exactly what I wanted.', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'),
  ('Maya Shah', 5.0, 'The facial suite is serene and beautifully designed. My skin looked lifted and bright before I even left the chair.', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80'),
  ('Claire Monroe', 5.0, 'Best blowout in the city. It had volume, movement, and that expensive finish I can never create at home.', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80'),
  ('Leah Simone', 5.0, 'The nail art was delicate, modern, and finished perfectly. Their hygiene and attention to detail are exceptional.', 'https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=400&q=80'),
  ('Isabella Moore', 4.9, 'My hair felt silkier after one treatment. The team explained every step and recommended a plan that felt honest.', 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=400&q=80')
on conflict do nothing;
