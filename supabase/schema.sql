-- ============================================================
-- Omni AI — Supabase Schema
-- Run this in Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- 1. PROFILES (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text not null,
  role text not null default 'user' check (role in ('admin', 'user')),
  avatar_url text,
  auth_provider text default 'email' check (auth_provider in ('email', 'google')),
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- 2. USER USAGE (free trial tracking per tool)
create table if not exists public.user_usage (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  tool_name text not null,
  usage_count integer not null default 0 check (usage_count >= 0),
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,
  unique (user_id, tool_name)
);

-- 3. SUBSCRIPTIONS
create table if not exists public.subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  plan text not null check (plan in ('weekly', 'monthly', 'yearly')),
  status text not null default 'active' check (status in ('active', 'expired', 'cancelled')),
  start_date date not null,
  end_date date not null,
  card_last_four text not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- 4. FEEDBACK / COMPLAINTS
-- View & reply in Supabase → Table Editor → feedback
-- Set admin_reply + status to respond; users see replies on /feedback
create table if not exists public.feedback (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  user_email text not null,
  user_name text,
  category text not null default 'feedback'
    check (category in ('feedback', 'complaint', 'suggestion', 'bug')),
  subject text not null,
  message text not null,
  status text not null default 'open'
    check (status in ('open', 'in_progress', 'resolved', 'closed')),
  admin_reply text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- 5. INDEXES
create index if not exists idx_user_usage_user_id on public.user_usage (user_id);
create index if not exists idx_user_usage_tool on public.user_usage (user_id, tool_name);
create index if not exists idx_subscriptions_user_id on public.subscriptions (user_id);
create index if not exists idx_subscriptions_status on public.subscriptions (user_id, status);
create index if not exists idx_feedback_user_id on public.feedback (user_id);
create index if not exists idx_feedback_status on public.feedback (status);
create index if not exists idx_feedback_created on public.feedback (created_at desc);

-- 6. AUTO-UPDATE updated_at
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger user_usage_updated_at
  before update on public.user_usage
  for each row execute function public.set_updated_at();

create trigger subscriptions_updated_at
  before update on public.subscriptions
  for each row execute function public.set_updated_at();

create trigger feedback_updated_at
  before update on public.feedback
  for each row execute function public.set_updated_at();

-- 7. AUTO-CREATE PROFILE ON SIGNUP
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url, auth_provider)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture'),
    case
      when coalesce(new.raw_app_meta_data->>'provider', '') = 'google' then 'google'
      else coalesce(new.raw_user_meta_data->>'auth_provider', 'email')
    end
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 8. ROW LEVEL SECURITY
alter table public.profiles enable row level security;
alter table public.user_usage enable row level security;
alter table public.subscriptions enable row level security;
alter table public.feedback enable row level security;

-- Profiles policies
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- User usage policies
create policy "Users can view own usage"
  on public.user_usage for select
  using (auth.uid() = user_id);

create policy "Users can insert own usage"
  on public.user_usage for insert
  with check (auth.uid() = user_id);

create policy "Users can update own usage"
  on public.user_usage for update
  using (auth.uid() = user_id);

-- Subscriptions policies
create policy "Users can view own subscriptions"
  on public.subscriptions for select
  using (auth.uid() = user_id);

create policy "Users can insert own subscriptions"
  on public.subscriptions for insert
  with check (auth.uid() = user_id);

-- Feedback policies (users submit + read own; admins manage in Table Editor / service role)
create policy "Users can view own feedback"
  on public.feedback for select
  using (auth.uid() = user_id);

create policy "Users can insert own feedback"
  on public.feedback for insert
  with check (auth.uid() = user_id);

create policy "Admins can view all feedback"
  on public.feedback for select
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'admin'
    )
  );

create policy "Admins can update all feedback"
  on public.feedback for update
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'admin'
    )
  );

-- 9. ATOMIC USAGE INCREMENT (run if not already applied)
create or replace function public.increment_tool_usage(p_user_id uuid, p_tool_name text)
returns public.user_usage
language plpgsql
security definer
set search_path = public
as $$
declare
  result public.user_usage;
begin
  insert into public.user_usage (user_id, tool_name, usage_count)
  values (p_user_id, p_tool_name, 1)
  on conflict (user_id, tool_name)
  do update set usage_count = user_usage.usage_count + 1
  returning * into result;
  return result;
end;
$$;

grant execute on function public.increment_tool_usage(uuid, text) to authenticated;
--
-- 1. Authentication → Providers → Google → Enable
--    Add redirect URL: http://localhost:3000/auth/callback
--    (and your production URL when deploying)
--
-- 2. Authentication → URL Configuration
--    Site URL: http://localhost:3000
--    Redirect URLs: http://localhost:3000/auth/callback
--
-- 3. Authentication → Providers → Email
--    Disable "Confirm email" for instant signup (optional, dev only)
-- ============================================================
