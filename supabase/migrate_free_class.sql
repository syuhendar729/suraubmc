-- Run this once in the Supabase Studio SQL Editor.
-- Lets a BMC University class be joined for free (infaq Rp0):
--   bmc_classes.allow_free : when true, "Gratis (Rp0)" is offered in the registration popup
--   bmc_registrations      : free registrations are stored with payment_method = 'free'
--                            and no proof image / sender account name ('' values)

alter table bmc_classes
  add column if not exists allow_free boolean not null default false;

alter table bmc_registrations
  drop constraint if exists bmc_registrations_payment_method_check;

alter table bmc_registrations
  add constraint bmc_registrations_payment_method_check
  check (payment_method in ('qris', 'bsi', 'free'));

-- Infaq Rp0 is only allowed for free registrations.
alter table bmc_registrations
  drop constraint if exists bmc_registrations_free_amount_check;

alter table bmc_registrations
  add constraint bmc_registrations_free_amount_check
  check ((payment_method = 'free') = (infaq_amount = 0));
