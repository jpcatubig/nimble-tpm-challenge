-- Run this in your Supabase project SQL editor
-- Project: feedfast-nimble-tpm (or whatever you name it)

create table if not exists public.comments (
  id          uuid default gen_random_uuid() primary key,
  page        text not null,           -- route slug: 'home', 'presentation', etc.
  section     text,                    -- optional anchor / section label
  author_name text not null,
  author_email text,
  body        text not null,
  created_at  timestamptz default now() not null
);

-- Allow public read (reviewers can see all comments)
alter table public.comments enable row level security;

create policy "Anyone can read comments"
  on public.comments for select
  using (true);

create policy "Anyone can insert comments"
  on public.comments for insert
  with check (true);

-- Index for fast page lookups
create index if not exists comments_page_idx on public.comments (page, section);
