# Banco de dados (Supabase)

Aqui mora o banco do BI **em forma de arquivos**. Quem tem acesso ao GitHub
muda o banco por aqui, sem precisar entrar no painel do Supabase. Quando o
código entra na branch `main`, uma automação aplica tudo no Supabase de verdade.

## Pastas

- `migrations/` — as mudanças do banco, uma por arquivo, na ordem da data.
  Já tem a base: `20261229000001_esquema_inicial.sql` (as 7 tabelas + leitura
  pública). **Nunca edite um arquivo antigo.** Para mudar algo, crie um novo.
- `seed.sql` — dados de EXEMPLO (cópia da viagem em 29/12/2026). Servem só
  para testar no seu computador ou no CI. **Não vão para a produção.**
- `config.jsonc` — configuração do Supabase local.

## Como mudar o banco

1. Crie um arquivo novo em `migrations/` com a data/hora na frente:
   `20270105143000_descricao_curta.sql` (14 números: ano, mês, dia, hora,
   minuto, segundo). Dica: `supabase migration new descricao_curta` cria o
   arquivo com o nome certo.
2. Escreva o SQL da mudança, por exemplo:
   ```sql
   alter table compras add column observacao text;
   ```
3. Abra um Pull Request. O CI monta um banco do zero e testa.
4. Quando o PR entra na `main`, a automação aplica no Supabase de produção.

### Mudar os DADOS da viagem (preços, pessoas) na produção

O `seed.sql` não altera a produção. Para mudar um dado que aparece no site,
escreva num arquivo de migração, por exemplo:
```sql
update custos_fixos set valor_total = 3000 where tipo = 'Casa';
insert into passageiros (id, nome, veiculo_id) values (11, 'Fulano', 3);
```

## Testar no seu computador (opcional)

Precisa de Docker. Da raiz do projeto:
```bash
npx supabase start     # sobe um Supabase local com as migrações e o seed
npx supabase db reset  # recria o banco do zero quando mudar uma migração
npx supabase stop
```
