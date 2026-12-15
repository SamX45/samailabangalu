-- Feedback table for the Feedback page. Paste all of this into Supabase > SQL Editor and click Run.

create table public.feedback (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 2 and 40),
  message text not null check (char_length(message) between 5 and 300),
  created_at timestamptz not null default now()
);

-- Row Level Security: the lock on the table. Visitors can only do what a policy below allows.
alter table public.feedback enable row level security;

create policy "anyone can read feedback"
  on public.feedback for select to anon, authenticated using (true);

create policy "anyone can add feedback"
  on public.feedback for insert to anon, authenticated with check (true);

-- No update or delete policy exists, so visitors cannot edit or remove anything.
-- You delete rows yourself in Table Editor.
grant select, insert on public.feedback to anon, authenticated;

-- Your existing client comments, inserted oldest first so Toyosi shows first on the site.
-- The last three come from your Utis-glam, Mustie Idress and WAVY (HAL3D) case studies.
insert into public.feedback (name, message) values
  ('Utis-glam',     'This is beautiful, and more than I expected.'),
  ('Mustie Idress', 'oh Sam, I love this, it’s so demure'),
  ('HAL3D',         'bro this is dope, e too make sense'),
  ('Abdul',         'Omo, see scholar. Aswr, the pics mad.'),
  ('Lola',          'This is beautiful.'),
  ('Ade',           'Guy, e make sense.'),
  ('Danny',         'Sammy, you too dey burst my head.'),
  ('Toyosi',        'Awwwn, this is cute.');
