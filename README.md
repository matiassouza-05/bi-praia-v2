# Vamo pra Praia — BI da viagem

App Next.js que lê os dados do Supabase (viagem a Guarujá).

## Rodar local
1. `npm install`
2. Copie `.env.local.example` para `.env.local` e preencha o Project URL e a anon key (Supabase > Project Settings > API).
3. `npm run dev` e abra http://localhost:3000

## Deploy (automático pelo GitHub)

Tudo que entra na branch `main` sobe sozinho, nesta ordem:

1. **Banco** — as migrações em `supabase/migrations/` são aplicadas no Supabase.
2. **Site** — o Vercel publica a versão nova.

Isso roda na GitHub Action `.github/workflows/publicar.yml`. Assim, qualquer
pessoa com acesso ao repositório muda o banco e o site **só pelo GitHub**, sem
precisar de acesso ao painel do Supabase nem do Vercel.

Em todo Pull Request, a Action `verificar.yml` monta um banco de teste e faz o
build do site, para pegar erro antes de publicar.

Para mexer no banco, veja [`supabase/README.md`](supabase/README.md).

### Segredos necessários (uma vez, em Settings → Secrets and variables → Actions)
- `SUPABASE_DB_URL` — string de conexão do Supabase (Session pooler, porta 5432).
- `VERCEL_TOKEN` — token da conta Vercel.
