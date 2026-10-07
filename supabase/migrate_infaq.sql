-- Run this once in the Supabase Studio SQL Editor.
-- Adds per-class infaq settings to bmc_classes:
--   min_infaq     : minimum infaq amount (Rp) for the class
--   infaq_options : preset amount choices shown as chips in the registration popup

alter table bmc_classes
  add column if not exists min_infaq bigint not null default 10000 check (min_infaq > 0);

alter table bmc_classes
  add column if not exists infaq_options jsonb not null default '[10000, 25000, 50000, 100000, 200000]';
