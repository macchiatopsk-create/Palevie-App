begin;

alter table public.outbound_clicks add column if not exists tone_id text;

create index if not exists outbound_clicks_tone_idx on public.outbound_clicks (tone_id, product_id);

commit;
