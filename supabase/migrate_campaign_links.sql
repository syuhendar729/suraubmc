-- Run this once in the Supabase Studio SQL Editor.
-- Program Donasi (home_campaigns) is already editable from the admin CMS.
-- This only resets every campaign's "Donasi" button link to /donation
-- (the old seed links like /donation/pembangunan don't exist and return 404).
-- No schema change is needed.

update home_campaigns
set items = (
  select coalesce(jsonb_agg(item || '{"link": "/donation"}'::jsonb order by ord), '[]'::jsonb)
  from jsonb_array_elements(items) with ordinality as t(item, ord)
)
where id = 1;
