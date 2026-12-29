-- Esquema base do BI da praia (estado atual do banco em 29/12/2026).
-- É idempotente de propósito: rodar de novo não quebra nem apaga nada.
-- Toda mudança nova no banco (tabela, coluna, etc.) entra num ARQUIVO NOVO
-- nesta pasta, nunca editando este. O nome começa com a data/hora, ex.:
--   supabase/migrations/20270105120000_adicionar_coluna_x.sql

-- Tabelas -------------------------------------------------------------------

create table if not exists veiculos (
  id        bigint primary key,
  nome      text not null,
  lugares   integer,
  motorista text
);

create table if not exists passageiros (
  id         bigint primary key,
  nome       text not null,
  veiculo_id bigint references veiculos(id)
);

create table if not exists carga (
  id         bigint primary key,
  veiculo_id bigint references veiculos(id),
  categoria  text not null
);

create table if not exists parametros (
  id         integer primary key default 1,
  pessoas    integer not null,
  dias       integer not null,
  cafes      integer not null,
  jantas     integer not null,
  churrascos integer not null
);

create table if not exists custos_fixos (
  id               bigint primary key,
  tipo             text not null,
  valor_total      numeric not null,
  valor_por_pessoa numeric,
  obs              text
);

create table if not exists cortes_carne (
  id       bigint primary key,
  ordem    integer,
  corte    text not null,
  preco_kg numeric not null
);

create table if not exists compras (
  id             bigint primary key,
  ordem          integer,
  categoria      text not null,
  item           text not null,
  unidade        text,
  preco_unit     numeric,
  base           text,
  consumo_pp     numeric,
  qtd_grupo      numeric,
  freq           numeric,
  qtd_necessaria numeric,
  qtd_comprar    numeric,
  subtotal       numeric not null default 0
);

-- Segurança: o site só precisa LER. Leitura liberada para todo mundo;
-- escrita fica bloqueada para o público (só entra pela chave de serviço
-- ou por migração). -----------------------------------------------------

alter table veiculos     enable row level security;
alter table passageiros  enable row level security;
alter table carga        enable row level security;
alter table parametros   enable row level security;
alter table custos_fixos enable row level security;
alter table cortes_carne enable row level security;
alter table compras      enable row level security;

do $$
declare t text;
begin
  foreach t in array array['veiculos','passageiros','carga','parametros','custos_fixos','cortes_carne','compras']
  loop
    execute format('drop policy if exists "leitura publica" on public.%I', t);
    execute format('create policy "leitura publica" on public.%I for select to anon, authenticated using (true)', t);
  end loop;
end $$;
