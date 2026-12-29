# Vida+ — Gestão de medicamentos

Aplicação web em Vue 3 para organizar medicamentos, lembretes e referências de receitas.

## Estado desta versão

Esta entrega organiza e corrige o frontend existente. Os dados ainda são armazenados no `localStorage` do navegador. **Backend, API, autenticação, PostgreSQL e sincronização entre dispositivos ainda serão implementados na próxima etapa.**

## Tecnologias

- Vue 3
- Vue Router
- Vite
- JavaScript
- CSS responsivo

## Requisitos

- Node.js 20.19+ (Node.js 24 LTS também é compatível)
- npm

## Executar localmente

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite no terminal.

## Gerar build de produção

```bash
npm run build
npm run preview
```

## Funcionalidades disponíveis

- Dashboard com resumo dos dados cadastrados.
- Cadastro, listagem, edição e exclusão de medicamentos.
- Cadastro de alarmes associados a medicamentos, com opção de repetição diária.
- Área de referências de receitas (título, data e observações).
- Layout adaptável para desktop e dispositivos móveis.

## Limitações conhecidas desta etapa

- `localStorage` é específico do navegador/dispositivo e não sincroniza dados.
- Alarmes do navegador só funcionam enquanto a aplicação permanece aberta; notificações dependem de permissão e suporte do navegador.
- Alarmes não substituem sistemas de notificação nativa/push.
- A área de receitas armazena referências textuais; upload seguro de arquivos será implementado com o backend.
- Ainda não há cadastro/login de usuários nem isolamento de dados por conta.

## Próxima etapa

Criar backend com Node.js/Express, API REST, PostgreSQL via Docker e Prisma. Os serviços em `src/services/` formam a camada de acesso aos dados do frontend e serão adaptados para consumir a API.

## Estrutura

```text
src/
├── router/       # Rotas da aplicação
├── services/     # Acesso e persistência dos dados locais
├── views/        # Páginas
├── assets/       # Recursos estáticos
├── App.vue       # Layout principal
├── main.js       # Inicialização
└── style.css     # Estilos globais
```
