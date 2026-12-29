# Kurae Solutions — Frontend

Aplicação frontend da landing page institucional da **KURAE**, construída com **Vue 3**, **TypeScript**, **Vite**, **Tailwind CSS** e **Vuetify 4**.

## 🚀 Tecnologias Principais

- **Vue 3** (Composition API & `<script setup>`)
- **TypeScript**
- **Vite**
- **Tailwind CSS v4** & **Vuetify 4** (UI e ícones `@mdi/font`)
- **Pinia** (estado global de erro, loader e notificações)
- **Vue Router** (rotas públicas da SPA)
- **Cloudflare Turnstile** (proteção antispam opcional no formulário de contato)
- **Vitest** & **Playwright** (testes unitários e E2E)

## 🧭 Arquitetura do MVP

```text
Navegador (Vue 3 SPA — Vercel)
 ├── /                          -> Landing Page institucional (HomeView)
 ├── /politica-de-privacidade   -> Política de Privacidade / LGPD (PrivacyPolicyView)
 └── Formulário de Contato      -> Validação client-side + Cloudflare Turnstile (opcional)
                                   -> Integração de envio de leads (em transição na KSS-53;
                                      rotas e serviços de autenticação/dashboard do backend
                                      Django foram removidos na KSS-94)
```

> **Nota de transição (KSS-94 → KSS-53):** Todas as rotas, páginas, layouts, stores e serviços ligados à autenticação, painel administrativo, upload e flags do backend Django foram removidos do frontend. Apenas `src/services/api.ts`, `src/services/lead.service.ts` e `VITE_API_BASE_URL` permanecem provisoriamente para o formulário de contato até a integração final definida na **KSS-53**.

## ⚙️ Configuração

Copie `.env.example` para `.env` na raiz do projeto:

```env
VITE_APP_NAME=Kurae Solutions
VITE_SITE_URL=http://localhost:5173
VITE_API_BASE_URL=http://localhost:8000
VITE_TURNSTILE_SITE_KEY=
E2E_BASE_URL=http://localhost:5173
```

Variáveis com prefixo `VITE_` são incorporadas ao JavaScript entregue ao navegador. Use-as
somente para configuração pública; nunca coloque tokens privados, senhas ou credenciais de banco
nelas. Mantenha arquivos `.env` locais fora do Git.

## 📦 Instalação e Execução

```sh
npm install
npm run dev
```

### Validação e build de produção

```sh
npm run test:unit -- --run
npm run build
npm run preview
```

## 📁 Estrutura do Projeto

- `public/` – arquivos estáticos servidos diretamente (favicon, ícones, etc.).
- `src/` – código-fonte da aplicação:
  - `assets/` – estilos globais, fontes e logos oficiais da Kurae.
  - `components/landing/` – seções da landing page (`Hero`, `LandingHeader`, `LandingAbout`, `ProjectsSection`, `TechStack`, `ApproachSteps`, `ContactForm`, `TurnstileWidget`, `LandingFooter`).
  - `components/projects/` – cards, modal e elementos visuais da vitrine de projetos.
  - `components/global/` – `GlobalLoader` e `GlobalSnackbar`.
  - `config/` – configurações de conteúdo e formulário (`landing.config.ts`).
  - `data/` – catálogo de projetos exibidos na landing (`projects.ts`).
  - `plugins/` – inicialização do Vuetify (`vuetify.ts`).
  - `router/` – rotas públicas da SPA (`index.ts`).
  - `services/` – utilitário de logging (`logger.ts`) e envio provisório de leads (`api.ts`, `lead.service.ts`).
  - `store/` – stores Pinia (`error.store.ts`, `loader.store.ts`, `notification.store.ts`).
  - `utils/` – validações e utilitários (`validation.ts`, `logLevels.ts`).
  - `views/` – telas principais (`HomeView.vue`, `PrivacyPolicyView.vue`, `AboutView.vue`).
- `tests/` – testes unitários (`tests/unit/`) e ponta a ponta (`tests/e2e/`).

## Seção de projetos

A landing page inclui um carrossel de projetos em `src/components/landing/ProjectsSection.vue`.
Os cards, modal e motivo SVG ficam em `src/components/projects/`; os dados e tipos estão em
`src/data/projects.ts`.

Para adicionar ou editar um projeto, atualize o array `projects` com um `slug` único, uma cor de
acento, tecnologias, seções de conteúdo e destaques. Quando houver uma imagem, informe seu caminho
em `cover`.

O carrossel usa scroll horizontal nativo e controles responsivos; o modal fecha com Escape, clique
fora ou botão de fechar, mantém o foco acessível e bloqueia o scroll da página enquanto está aberto.

### Lembrete Importante

Antes de enviar qualquer alteração ou criar um pull request, **sempre execute uma compilação completa** para verificar se não há erros de compilação/tipagem no código:

```sh
npm run build
```

## Licença, segurança e visibilidade

Este repositório é público para permitir o deploy. Código, histórico, branches, pull requests e
logs de CI podem ser vistos por qualquer pessoa. Não versione credenciais, dados pessoais ou
informações comerciais internas. Consulte [LICENSE](LICENSE), [SECURITY.md](SECURITY.md) e o
[plano de segurança e visibilidade](docs/seguranca-e-visibilidade.md).
