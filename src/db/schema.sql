-- Tabela de usuários
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(200) UNIQUE NOT NULL,
  senha_hash VARCHAR(255) NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de medicamentos
CREATE TABLE medicamentos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(200) NOT NULL,
  dosagem VARCHAR(100),
  observacoes TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de alarmes
CREATE TABLE alarmes (
  id SERIAL PRIMARY KEY,
  medicamento_id INTEGER REFERENCES medicamentos(id) ON DELETE CASCADE,
  horario TIMESTAMP NOT NULL,
  repetir VARCHAR(20),
  ativo BOOLEAN DEFAULT TRUE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_alarmes_horario ON alarmes(horario);
