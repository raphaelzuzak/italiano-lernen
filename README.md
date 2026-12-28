# Italiano Lernen

Persönliche Italienisch-Lern-App mit Login.

## Supabase einrichten (einmalig)
1. Gehe zu https://supabase.com und erstelle ein kostenloses Projekt
2. Unter Project Settings → API findest du:
   - Project URL
   - anon public key
3. Trage beide Werte in `config.js` ein
4. Unter SQL Editor führe dieses SQL aus:

```sql
create table user_settings (
  user_id uuid references auth.users primary key,
  api_key text,
  rules text,
  updated_at timestamp with time zone default now()
);

alter table user_settings enable row level security;

create policy "Users can manage own settings"
on user_settings for all
using (auth.uid() = user_id);
```

5. Unter Authentication → Providers → Email aktivieren (Magic Link ist standardmäßig an)

Danach kannst du dich mit E-Mail anmelden und dein API-Key + Regeln werden pro Konto gespeichert.
