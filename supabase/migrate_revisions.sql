-- Run this once in the Supabase Studio SQL Editor.
-- Applies the admin-dashboard revision requests:
--   1. contact_info: store bare WhatsApp number + Instagram username instead of full links.
--   2. about_five_pillars: simplify each pillar down to {id, title, iconName, description}.

-- ============ 1. contact_info ============
alter table contact_info add column if not exists whatsapp_number text;
alter table contact_info add column if not exists instagram_username text;

update contact_info
set
  whatsapp_number = regexp_replace(whatsapp, '^https://wa\.me/\+?', ''),
  instagram_username = regexp_replace(regexp_replace(instagram, '^https://instagram\.com/', ''), '/$', '')
where id = 1;

alter table contact_info alter column whatsapp_number set not null;
alter table contact_info alter column instagram_username set not null;

alter table contact_info drop column if exists whatsapp;
alter table contact_info drop column if exists instagram;

-- ============ 2. about_five_pillars ============
update about_five_pillars
set pillars = (
  select jsonb_agg(
    jsonb_build_object(
      'id', elem->>'id',
      'title', elem->>'shortName',
      'iconName', elem->>'iconName',
      'description', elem->>'description'
    )
  )
  from jsonb_array_elements(pillars) as elem
)
where id = 1;
