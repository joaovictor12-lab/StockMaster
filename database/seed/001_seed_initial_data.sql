-- Dados iniciais minimos para operacao local.
INSERT INTO permissoes (nome, descricao)
VALUES
  ('administrador', 'Acesso total ao sistema.'),
  ('gerente', 'Gerencia estoque, categorias e fornecedores.'),
  ('funcionario', 'Registra entradas, saidas e consulta estoque.')
ON CONFLICT (nome) DO NOTHING;

INSERT INTO categorias (nome, descricao)
VALUES ('Geral', 'Categoria padrao para produtos iniciais.')
ON CONFLICT (nome) DO NOTHING;

INSERT INTO configuracoes (chave, valor)
VALUES
  ('empresa', '{"nome": "StockMaster Pro"}'),
  ('estoque', '{"alerta_baixo_estoque": true}')
ON CONFLICT (chave) DO NOTHING;
