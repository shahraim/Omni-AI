-- ============================================================
-- Omni AI — Feedback / Complaints table (standalone)
-- Run in Supabase Dashboard → SQL Editor if you already have the rest of the schema
-- Then open Table Editor → feedback to view & reply
-- ============================================================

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

create index if not exists idx_feedback_user_id on public.feedback (user_id);
create index if not exists idx_feedback_status on public.feedback (status);
create index if not exists idx_feedback_created on public.feedback (created_at desc);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists feedback_updated_at on public.feedback;
create trigger feedback_updated_at
  before update on public.feedback
  for each row execute function public.set_updated_at();

alter table public.feedback enable row level security;

drop policy if exists "Users can view own feedback" on public.feedback;
create policy "Users can view own feedback"
  on public.feedback for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own feedback" on public.feedback;
create policy "Users can insert own feedback"
  on public.feedback for insert
  with check (auth.uid() = user_id);

drop policy if exists "Admins can view all feedback" on public.feedback;
create policy "Admins can view all feedback"
  on public.feedback for select
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'admin'
    )
  );

drop policy if exists "Admins can update all feedback" on public.feedback;
create policy "Admins can update all feedback"
  on public.feedback for update
  using (
    exists (
      select 1 from public.profiles
      where profiles.id = auth.uid() and profiles.role = 'admin'
    )
  );
