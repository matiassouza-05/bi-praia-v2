-- Dados de EXEMPLO para o banco de teste local e do CI (supabase db start).
-- NÃO vai para a produção: o deploy roda 'db push', que não aplica o seed.
-- É uma cópia do estado do banco em 29/12/2026, só para testar as telas.

insert into veiculos (id, nome, lugares, motorista) values
  (2, 'New Fiesta', 5, null),
  (3, 'Up', 5, null)
on conflict (id) do update set nome=excluded.nome, lugares=excluded.lugares, motorista=excluded.motorista;

insert into passageiros (id, nome, veiculo_id) values
  (1, 'Matias', 3),
  (2, 'Kutz', 3),
  (3, 'Naju', 3),
  (4, 'Lucas', 3),
  (5, 'Giu', 3),
  (6, 'Vieira', 2),
  (7, 'Mateus', 2),
  (8, 'Doro', 2),
  (9, 'Daphine', 2),
  (10, 'Pedro', 2)
on conflict (id) do update set nome=excluded.nome, veiculo_id=excluded.veiculo_id;

insert into carga (id, veiculo_id, categoria) values
  (1, null, 'Bebidas'),
  (2, null, 'Churrasco'),
  (3, 2, 'Outros'),
  (4, 2, 'Café'),
  (5, 3, 'Janta')
on conflict (id) do update set veiculo_id=excluded.veiculo_id, categoria=excluded.categoria;

insert into parametros (id, pessoas, dias, cafes, jantas, churrascos) values
  (1, 10, 3, 3, 2, 2)
on conflict (id) do update set pessoas=excluded.pessoas, dias=excluded.dias, cafes=excluded.cafes, jantas=excluded.jantas, churrascos=excluded.churrascos;

insert into custos_fixos (id, tipo, valor_total, valor_por_pessoa, obs) values
  (1, 'Casa', 2882, 288.2, 'R$ 2.882 no total, dividido por 10'),
  (2, 'Gasolina', 267, 26.7, 'Estimativa ida/volta Várzea Paulista-Guarujá, 2 carros, ~280 km, ~13 km/l, ~R$6,20/L')
on conflict (id) do update set tipo=excluded.tipo, valor_total=excluded.valor_total, valor_por_pessoa=excluded.valor_por_pessoa, obs=excluded.obs;

insert into cortes_carne (id, ordem, corte, preco_kg) values
  (1, 1, 'Picanha', 85),
  (2, 2, 'Maminha', 60),
  (3, 3, 'Contra-filé', 59),
  (4, 4, 'Alcatra', 51),
  (5, 5, 'Fraldinha', 48),
  (6, 6, 'Costela bovina', 29),
  (7, 7, 'Linguiça toscana', 25),
  (8, 8, 'Frango (coxa/sobrecoxa)', 12),
  (9, 9, 'Média dos melhores cortes', 60)
on conflict (id) do update set ordem=excluded.ordem, corte=excluded.corte, preco_kg=excluded.preco_kg;

insert into compras (id, ordem, categoria, item, unidade, preco_unit, base, consumo_pp, qtd_grupo, freq, qtd_necessaria, qtd_comprar, subtotal) values
  (1, 1, 'Café', 'Leite', '1', 5.5, 'pessoa', 0.15, null, 3, 4.5, 5, 27.5),
  (2, 2, 'Café', 'Pão', '1', 1.25, 'pessoa', 2, null, 3, 60, 60, 75),
  (3, 3, 'Café', 'Café', '1', 20, 'grupo', null, 0.3, 3, 0.9, 1, 20),
  (4, 4, 'Café', 'Queijo', '1kg', 60, 'pessoa', 0.04, null, 3, 1.2, 1.5, 90),
  (5, 5, 'Café', 'Presunto', '1', 30, 'grupo', null, 1, 3, 3, 2, 60),
  (6, 6, 'Café', 'Manteiga', '2', 12, 'grupo', null, 1, 1, 1, 1, 12),
  (7, 7, 'Café', 'Biscoitos', '1', 7, 'grupo', null, 1, 3, 3, 4, 28),
  (8, 8, 'Café', 'Abacaxi', '1', 8, 'grupo', null, 1, 3, 3, 2, 16),
  (9, 9, 'Janta', 'Arroz', '5kg', 17.5, 'pessoa', 0.12, null, 2, 2.4, 1, 17.5),
  (10, 10, 'Janta', 'Alho', '1', 3, 'grupo', null, 1, 1, 1, 10, 30),
  (11, 11, 'Janta', 'Óleo', '1', 7.5, 'grupo', null, 1, 1, 1, 1, 7.5),
  (12, 12, 'Janta', 'Sal', '1', 3, 'grupo', null, 1, 1, 1, 1, 3),
  (13, 13, 'Janta', 'Farinha', '1', 6, 'grupo', null, 1, 1, 1, 3, 18),
  (14, 14, 'Janta', 'Bacon', '1', 12, 'grupo', null, 1, 2, 2, 2, 24),
  (15, 15, 'Janta', 'Batata', '1kg', 6, 'pessoa', 0.15, null, 2, 3, 3, 18),
  (16, 16, 'Janta', 'Cenoura', '1kg', 5.5, 'pessoa', 0.05, null, 2, 1, 1, 5.5),
  (17, 17, 'Janta', 'Maionese', '1', 9, 'grupo', null, 1, 1, 1, 5, 45),
  (18, 18, 'Janta', 'Ovo', '1', 8, 'grupo', null, 2, 1, 2, 2, 16),
  (19, 19, 'Janta', 'Vagem', '1kg', 10, 'pessoa', 0.08, null, 2, 1.6, 1, 10),
  (20, 20, 'Janta', 'Couve', '1', 4, 'grupo', null, 1, 2, 2, 2, 8),
  (21, 21, 'Janta', 'Açúcar', '1', 4.5, 'grupo', null, 1, 1, 1, 1, 4.5),
  (22, 22, 'Churrasco', 'Carne (churrasco)', '1kg', 60, 'pessoa', 0.4, null, 2, 8, 8, 480),
  (23, 23, 'Churrasco', 'Linguiça', '1kg', 25, 'pessoa', 0.2, null, 2, 4, 4, 100),
  (24, 24, 'Churrasco', 'Frango', '1kg', 20, 'pessoa', 0.2, null, 2, 4, 4, 80),
  (25, 25, 'Churrasco', 'Pão de alho', '1', 15, 'pessoa', 0.1, null, 2, 2, 5, 75),
  (26, 26, 'Churrasco', 'Carvão', '1', 25, 'grupo', null, 1, 2, 2, 2, 50),
  (27, 27, 'Churrasco', 'Acendedor', '1', 8, 'grupo', null, 1, 1, 1, 1, 8),
  (28, 28, 'Churrasco', 'Sal grosso', '1', 4, 'grupo', null, 1, 1, 1, 1, 4),
  (29, 29, 'Churrasco', 'Tempero', '1', 20, 'grupo', null, 1, 1, 1, 1, 20),
  (30, 30, 'Churrasco', 'Limão', '1kg', 4, 'pessoa', 0.03, null, 2, 0.6, 3, 12),
  (31, 31, 'Churrasco', 'Vinagre', '1', 4, 'grupo', null, 1, 2, 2, 2, 8),
  (32, 32, 'Churrasco', 'Tomate', '1kg', 8, 'pessoa', 0.1, null, 2, 2, 2, 16),
  (33, 33, 'Churrasco', 'Cebola', '1kg', 5.5, 'pessoa', 0.05, null, 2, 1, 3, 16.5),
  (34, 34, 'Churrasco', 'Cheiro verde', '1', 3.5, 'grupo', null, 1, 2, 2, 3, 10.5),
  (35, 35, 'Churrasco', 'Ketchup', '1', 14, 'grupo', null, 1, 1, 1, 2, 28),
  (36, 36, 'Churrasco', 'Mostarda', '1', 10, 'grupo', null, 1, 1, 1, 1, 10),
  (37, 37, 'Bebidas', 'Refri', '1', 9, 'pessoa', 0.2, null, 3, 6, 5, 45),
  (38, 38, 'Bebidas', 'Suco', '1', 9, 'pessoa', 0.15, null, 3, 4.5, 5, 45),
  (39, 39, 'Bebidas', 'Água', '', null, 'pessoa', 0.3, null, 3, 9, 10, 0),
  (40, 40, 'Outros', 'Papel higiênico (12 rolos)', '1', 18, 'grupo', null, 1, 1, 1, 1, 18),
  (41, 41, 'Outros', 'Detergente', '1', 3, 'grupo', null, 1, 1, 1, 1, 3),
  (42, 42, 'Outros', 'Esponja', '1', 2.5, 'grupo', null, 1, 1, 1, 3, 7.5),
  (43, 43, 'Outros', 'Saco de lixo', '1', 8, 'grupo', null, 1, 1, 1, 2, 16),
  (44, 44, 'Outros', 'Copo descartável', '1', 6, 'grupo', null, 1, 1, 1, 2, 12),
  (45, 45, 'Outros', 'Papel toalha', '1', 6, 'grupo', null, 1, 1, 1, 3, 18),
  (46, 46, 'Outros', 'Papel alumínio', '1', 8, 'grupo', null, 1, 1, 1, 2, 16),
  (47, 47, 'Outros', 'Hambúrguer/pizza', '1', 50, 'grupo', null, 1, 1, 1, 1, 50)
on conflict (id) do update set ordem=excluded.ordem, categoria=excluded.categoria, item=excluded.item, unidade=excluded.unidade, preco_unit=excluded.preco_unit, base=excluded.base, consumo_pp=excluded.consumo_pp, qtd_grupo=excluded.qtd_grupo, freq=excluded.freq, qtd_necessaria=excluded.qtd_necessaria, qtd_comprar=excluded.qtd_comprar, subtotal=excluded.subtotal;
