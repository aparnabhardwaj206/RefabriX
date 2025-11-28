-- Create profiles table (user data)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text,
  last_name text,
  style_preferences jsonb,
  body_measurements jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create closet items table
create table if not exists public.closet_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  category text not null,
  color text,
  material text,
  image_url text,
  size text,
  sustainability_score integer,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create outfit suggestions table
create table if not exists public.outfit_suggestions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  items jsonb not null,
  occasion text,
  sustainability_score integer,
  created_at timestamp with time zone default now()
);

-- Create style quiz responses table
create table if not exists public.quiz_responses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  responses jsonb not null,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.closet_items enable row level security;
alter table public.outfit_suggestions enable row level security;
alter table public.quiz_responses enable row level security;

-- Create RLS policies for profiles
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- Create RLS policies for closet_items
create policy "closet_items_select_own" on public.closet_items for select using (auth.uid() = user_id);
create policy "closet_items_insert_own" on public.closet_items for insert with check (auth.uid() = user_id);
create policy "closet_items_update_own" on public.closet_items for update using (auth.uid() = user_id);
create policy "closet_items_delete_own" on public.closet_items for delete using (auth.uid() = user_id);

-- Create RLS policies for outfit_suggestions
create policy "outfit_suggestions_select_own" on public.outfit_suggestions for select using (auth.uid() = user_id);
create policy "outfit_suggestions_insert_own" on public.outfit_suggestions for insert with check (auth.uid() = user_id);
create policy "outfit_suggestions_delete_own" on public.outfit_suggestions for delete using (auth.uid() = user_id);

-- Create RLS policies for quiz_responses
create policy "quiz_responses_select_own" on public.quiz_responses for select using (auth.uid() = user_id);
create policy "quiz_responses_insert_own" on public.quiz_responses for insert with check (auth.uid() = user_id);
