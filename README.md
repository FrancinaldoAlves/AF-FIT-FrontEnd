# Frontend do Sistema de Academia AF-FIT

O AF-FIT reúne a gestão da academia e o acompanhamento dos treinos em uma interface web com três perfis de acesso.

- **Administrador** — cadastra alunos e personal trainers, consulta usuários e renova planos.
- **Personal trainer** — vincula alunos e pode consultar, criar e excluir fichas de treino.
- **Aluno** — consulta seu plano e sua ficha de treino e pode alterar a senha.

## Conteúdos

- [Tecnologias e dependências](#tecnologias-e-dependências)
- [Ambientes de execução](#ambientes-de-execução)
- [Inicializando o frontend localmente](#inicializando-o-frontend-localmente)

## Tecnologias e dependências

A aplicação foi desenvolvida em **JavaScript** com as seguintes ferramentas:

- **React e React DOM** para construir e renderizar a interface. [React](https://react.dev/)
- **Vite** para executar o servidor de desenvolvimento e gerar o build. [Vite](https://vite.dev/)
- **Axios** para enviar requisições HTTP à API. [Axios](https://axios-http.com/)
- **ESLint** para analisar o código. [ESLint](https://eslint.org/)

## Ambientes de execução

Para o desenvolvimento local, use **Node.js 22.13 ou superior na série 22**, ou **Node.js 24 ou superior**, com **npm**.

O frontend usa a API Flask do AF-FIT para autenticação e acesso aos dados. Em desenvolvimento, o Vite encaminha as requisições para `http://127.0.0.1:5000`. O endereço está definido em [`AF-FIT-Frontend/vite.config.js`](AF-FIT-Frontend/vite.config.js).

> [!IMPORTANT]
> A configuração local do frontend já está no `vite.config.js`. Configure o `.env` no repositório do backend e mantenha a API em execução para fazer login e usar os painéis. [Instruções do backend AF-FIT](https://github.com/yothur/AF-FIT-Backend#inicializando-a-api-localmente)

## Inicializando o frontend localmente

1. Na raiz do repositório, entre na pasta da aplicação.

   ```sh
   cd AF-FIT-Frontend
   ```

2. Instale as dependências com as versões registradas no `package-lock.json`.

   ```sh
   npm ci
   ```

3. Inicie o servidor de desenvolvimento.

   ```sh
   npm run dev
   ```

4. Abra `http://localhost:5173` ou o endereço exibido pelo Vite no terminal. Para entrar, use uma conta cadastrada no backend.

### Comandos adicionais

- `npm run lint` verifica o código com o ESLint.
- `npm run build` gera os arquivos de produção em `AF-FIT-Frontend/dist/`.
- `npm run preview` abre uma prévia local após gerar o build.
