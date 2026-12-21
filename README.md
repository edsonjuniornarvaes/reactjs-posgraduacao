# reactjs-posgraduacao

Trabalho do curso de Pós-Graduação em Desenvolvimento Web e Dispositivos Móveis (2019): SPA React com login (autenticação fake, em memória), home e telas de usuários e tarefas — cadastro e listagem consumindo a API pública JSONPlaceholder.

## Stack

- React 19.3 + Vite 8 (antes Create React App 3)
- React Router 7
- Reactstrap 9 + Bootstrap 5, Font Awesome 7
- Axios 1

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção (dist/)
npm run preview  # serve o build
```

Login: qualquer e-mail/senha preenchidos habilitam o botão; a autenticação é fake (`src/helpers/fake-auth.js`, só em memória — recarregar a página desloga).

## Rotas

| Rota | Tela |
| --- | --- |
| `/` | Login |
| `/api/home` | Home (privada) |
| `/api/usuarios` e `/api/usuarios/:userId` | Listagem/detalhe de usuários (JSONPlaceholder `/users`) |
| `/api/cadastrarUsuarios` | Cadastro de usuário (formulário, sem persistência) |
| `/api/tarefas` e `/api/tarefas/:taskId` | Listagem/detalhe de tarefas (JSONPlaceholder `/todos`) |
| `/api/cadastrarTarefas` | Cadastro de tarefa (formulário, sem persistência) |
| `*` | NotFound |

## Estrutura

```
index.html               # entrada do Vite
vite.config.js           # Vite + transform de JSX em arquivos .js (legado do CRA)
src/
  index.js               # createRoot + CSS (Bootstrap/Font Awesome)
  App.js                 # MainLayout
  layout/MainLayout.js   # BrowserRouter + rotas
  components/PrivateRoute.js
  helpers/fake-auth.js   # autenticação fake em memória
  helpers/withRouter.js  # ponte history/match (Router v5) para os class components
  pages/                 # Login, Home, NotFound, Usuarios/, Tarefas/
public/                  # favicon, manifest (index.html antigo do CRA ficou obsoleto)
```

## Status

Projeto de estudo, sem deploy. Em 2026-12-21: CRA 3/react-scripts -> Vite 8, React 16 -> 19.3, React Router 5 -> 7 (Switch/Redirect/render migrados; class components mantidos via `withRouter`), Bootstrap 4 -> 5, Reactstrap 8 -> 9, Axios 0.19 -> 1, Font Awesome 4 -> 7; rotas de detalhe de usuário/tarefa, que estavam quebradas no original (path e função inexistentes), foram corrigidas. Validação: `npm install` e `npm run build` verdes (aviso de peer do `react-popper`, dependência do Reactstrap, com React 19). Chamadas ao JSONPlaceholder não foram exercitadas em navegador.
