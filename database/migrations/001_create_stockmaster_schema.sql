-- Estrutura inicial do banco StockMaster Pro.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Atualiza automaticamente o campo updated_at em tabelas mutaveis.
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Bloqueia alteracoes diretas no historico de movimentacoes.
CREATE OR REPLACE FUNCTION prevent_movimentacoes_changes()
RETURNS TRIGGER AS $$
BEGIN
  RAISE EXCEPTION 'Movimentacoes sao historicas e imutaveis.';
END;
$$ LANGUAGE plpgsql;

CREATE TABLE IF NOT EXISTS permissoes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(80) NOT NULL UNIQUE,
  descricao TEXT,
  status VARCHAR(30) NOT NULL DEFAULT 'ativo',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS usuarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permissao_id UUID REFERENCES permissoes(id),
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL,
  cargo VARCHAR(30) NOT NULL DEFAULT 'funcionario',
  status VARCHAR(30) NOT NULL DEFAULT 'ativo',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  CONSTRAINT usuarios_cargo_check CHECK (cargo IN ('administrador', 'gerente', 'funcionario'))
);

CREATE TABLE IF NOT EXISTS categorias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(120) NOT NULL UNIQUE,
  descricao TEXT,
  status VARCHAR(30) NOT NULL DEFAULT 'ativo',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS fornecedores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(180) NOT NULL,
  documento VARCHAR(40),
  email VARCHAR(180),
  telefone VARCHAR(40),
  status VARCHAR(30) NOT NULL DEFAULT 'ativo',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS clientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(180) NOT NULL,
  documento VARCHAR(40),
  email VARCHAR(180),
  telefone VARCHAR(40),
  status VARCHAR(30) NOT NULL DEFAULT 'ativo',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS produtos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  categoria_id UUID REFERENCES categorias(id),
  fornecedor_id UUID REFERENCES fornecedores(id),
  nome VARCHAR(180) NOT NULL,
  descricao TEXT,
  codigo_barras VARCHAR(80) UNIQUE,
  sku VARCHAR(80),
  imagem_url TEXT,
  quantidade_atual NUMERIC(12, 3) NOT NULL DEFAULT 0,
  estoque_minimo NUMERIC(12, 3) NOT NULL DEFAULT 0,
  preco_custo NUMERIC(12, 2) NOT NULL DEFAULT 0,
  preco_venda NUMERIC(12, 2) NOT NULL DEFAULT 0,
  status VARCHAR(40) NOT NULL DEFAULT 'ativo',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  CONSTRAINT produtos_quantidade_check CHECK (quantidade_atual >= 0),
  CONSTRAINT produtos_estoque_minimo_check CHECK (estoque_minimo >= 0),
  CONSTRAINT produtos_preco_custo_check CHECK (preco_custo >= 0),
  CONSTRAINT produtos_preco_venda_check CHECK (preco_venda >= 0)
);

CREATE TABLE IF NOT EXISTS movimentacoes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  produto_id UUID NOT NULL REFERENCES produtos(id),
  usuario_id UUID REFERENCES usuarios(id),
  tipo VARCHAR(10) NOT NULL,
  quantidade NUMERIC(12, 3) NOT NULL,
  preco_custo NUMERIC(12, 2),
  observacao TEXT,
  status VARCHAR(30) NOT NULL DEFAULT 'ativo',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  CONSTRAINT movimentacoes_tipo_check CHECK (tipo IN ('in', 'out', 'estorno')),
  CONSTRAINT movimentacoes_quantidade_check CHECK (quantidade > 0)
);

CREATE TABLE IF NOT EXISTS logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID REFERENCES usuarios(id),
  entidade VARCHAR(80),
  entidade_id UUID,
  acao VARCHAR(80) NOT NULL,
  dados JSONB,
  status VARCHAR(30) NOT NULL DEFAULT 'ativo',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS configuracoes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chave VARCHAR(120) NOT NULL UNIQUE,
  valor JSONB NOT NULL DEFAULT '{}'::JSONB,
  status VARCHAR(30) NOT NULL DEFAULT 'ativo',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_produtos_codigo_barras ON produtos(codigo_barras);
CREATE INDEX IF NOT EXISTS idx_produtos_nome ON produtos(nome);
CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios(email);
CREATE INDEX IF NOT EXISTS idx_movimentacoes_created_at ON movimentacoes(created_at);
CREATE INDEX IF NOT EXISTS idx_movimentacoes_produto_id ON movimentacoes(produto_id);

DROP TRIGGER IF EXISTS trg_permissoes_updated_at ON permissoes;
CREATE TRIGGER trg_permissoes_updated_at BEFORE UPDATE ON permissoes
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_usuarios_updated_at ON usuarios;
CREATE TRIGGER trg_usuarios_updated_at BEFORE UPDATE ON usuarios
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_categorias_updated_at ON categorias;
CREATE TRIGGER trg_categorias_updated_at BEFORE UPDATE ON categorias
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_fornecedores_updated_at ON fornecedores;
CREATE TRIGGER trg_fornecedores_updated_at BEFORE UPDATE ON fornecedores
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_clientes_updated_at ON clientes;
CREATE TRIGGER trg_clientes_updated_at BEFORE UPDATE ON clientes
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_produtos_updated_at ON produtos;
CREATE TRIGGER trg_produtos_updated_at BEFORE UPDATE ON produtos
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_logs_updated_at ON logs;
CREATE TRIGGER trg_logs_updated_at BEFORE UPDATE ON logs
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_configuracoes_updated_at ON configuracoes;
CREATE TRIGGER trg_configuracoes_updated_at BEFORE UPDATE ON configuracoes
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_movimentacoes_prevent_update ON movimentacoes;
CREATE TRIGGER trg_movimentacoes_prevent_update BEFORE UPDATE ON movimentacoes
FOR EACH ROW EXECUTE FUNCTION prevent_movimentacoes_changes();

DROP TRIGGER IF EXISTS trg_movimentacoes_prevent_delete ON movimentacoes;
CREATE TRIGGER trg_movimentacoes_prevent_delete BEFORE DELETE ON movimentacoes
FOR EACH ROW EXECUTE FUNCTION prevent_movimentacoes_changes();
