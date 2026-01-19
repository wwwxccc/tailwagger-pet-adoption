-- Enable Row Level Security
alter table if exists public.pets enable row level security;
alter table if exists public.applications enable row level security;
alter table if exists public.favorites enable row level security;

-- Create Pets Table
create table if not exists public.pets (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  breed text not null,
  age text not null,
  gender text not null check (gender in ('Male', 'Female')),
  distance text not null,
  image text not null,
  tags text[] default '{}',
  description text not null,
  status text not null check (status in ('Available', 'Adopted', 'Active')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Applications Table
create table if not exists public.applications (
  id uuid default gen_random_uuid() primary key,
  pet_id uuid references public.pets(id) not null,
  user_id uuid default auth.uid(), -- Optional link to auth.users if using Auth
  full_name text not null,
  phone text not null,
  living_situation text not null check (living_situation in ('Apartment', 'House')),
  ownership text not null check (ownership in ('Own', 'Rent')),
  hours_alone integer not null,
  has_other_pets boolean not null,
  has_children boolean not null,
  experience text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected'))
);

-- Create Favorites Table
create table if not exists public.favorites (
  id uuid default gen_random_uuid() primary key,
  user_id uuid default auth.uid() not null,
  pet_id uuid references public.pets(id) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, pet_id)
);

-- RLS Policies

-- Pets: Everyone can read
create policy "Pets are viewable by everyone" on public.pets
  for select using (true);

-- Applications: Users can insert their own applications
create policy "Users can submit applications" on public.applications
  for insert with check (true);

-- Favorites: Users can view their own favorites
create policy "Users can view their own favorites" on public.favorites
  for select using (auth.uid() = user_id);

-- Favorites: Users can insert their own favorites
create policy "Users can add favorites" on public.favorites
  for insert with check (auth.uid() = user_id);

-- Favorites: Users can delete their own favorites
create policy "Users can remove favorites" on public.favorites
  for delete using (auth.uid() = user_id);
