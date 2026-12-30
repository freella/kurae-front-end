# Deploy do frontend na Vercel

## Configuração do projeto

- Repositório: `freella/kurae-front-end` (GitHub).
- Branch de produção desejada: `main`, depois que as alterações aprovadas forem integradas a partir da `dev`. Enquanto o trabalho estiver em `dev`, usar os deploys de Preview para validação.
- Framework: Vite; diretório raiz: raiz deste repositório.
- Build: `npm run build`; saída: `dist`.
- A integração Git da Vercel publica `main` em produção e cria um preview para cada pull request. Não é necessário outro workflow de deploy.
- `vercel.json` redireciona rotas da SPA, como `/politica-de-privacidade`, para `index.html`.

## Variáveis de ambiente

Configurar na Vercel para **Production** e **Preview** apenas variáveis públicas (`VITE_*`), sem tokens privados ou credenciais de banco:

| Variável | Uso |
| --- | --- |
| `VITE_APP_NAME` | Nome público da aplicação (`Kurae Solutions`). |
| `VITE_SITE_URL` | URL pública do site no ambiente correspondente. |
| `VITE_TURNSTILE_SITE_KEY` | Site Key pública do Cloudflare Turnstile (opcional). |
| `VITE_API_BASE_URL` | **Transitória até a KSS-53:** endpoint de envio do formulário; remover da Vercel assim que a integração direta do formulário externo substituir `lead.service.ts`. |

> As funcionalidades de autenticação, dashboard e variáveis de backend Django foram removidas do frontend na **KSS-94**.

## Importação na conta Vercel

1. Na conta que será dona do projeto, instalar/autorizar a integração Vercel no GitHub da organização `freella`. Um administrador da organização pode precisar aprovar o acesso.
2. Em **Add New → Project**, selecionar o repositório público `freella/kurae-front-end`.
3. Confirmar **Framework Preset: Vite**, **Root Directory: `./`**, **Build Command: `npm run build`** e **Output Directory: `dist`**.
4. Configurar a branch de produção nas configurações Git do projeto. Não selecionar `dev` como produção durante a validação.
5. Configurar apenas as variáveis públicas necessárias ao ambiente (nunca incluir `SECRET_KEY` ou `DB_*`).
6. Ativar **Web Analytics** e criar um novo deploy para começar a coletar visualizações de página.

O plano Hobby permite importar o repositório público, mas a Vercel o restringe a uso pessoal e não comercial. Para a publicação comercial da Kurae e para consultar os eventos personalizados, é necessário um plano compatível. O Analytics básico de páginas pode ser validado separadamente em um projeto pessoal de teste.

## Verificação antes da publicação

1. Executar `npm ci` e `npm run build` na branch que será publicada.
2. Confirmar que o PR recebe um preview e que `/` e `/politica-de-privacidade` carregam diretamente nesse endereço.
3. Validar o envio do formulário no preview conforme a integração ativa (KSS-53).
4. Confirmar que um push em `main` gera um deploy de produção e repetir as verificações no domínio de produção.
5. Registrar a URL de um deploy anterior. Para testar rollback, usar a ação **Rollback** na Vercel, conferir a versão servida e depois promover novamente a versão atual.

## Web Analytics

Depois de criar o projeto, ativar **Web Analytics** no painel da Vercel e fazer um novo deploy. Conferir no painel as visualizações, origens do tráfego e dispositivos após visitas de teste. O frontend já inclui o componente de Analytics e os eventos `vitalis_cta_click` e `contact_form_submitted` (sem nome ou email). A visualização de eventos personalizados exige plano Pro ou Enterprise. O CTA da página inicial leva à seção `#contato`.
