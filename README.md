# Rick and Morty React

Aplicação React desenvolvida com Vite para buscar personagens da API Rick and Morty.

## Visão geral

Este projeto permite consultar personagens pelo número de ID e exibir os dados retornados pela API, como:

- imagem
- nome
- status
- espécie
- gênero
- ID

## Deploy

A aplicação está disponível em:

<a href="https://rickand-morty-react-pi.vercel.app/" target="_blank" rel="noreferrer">https://rickand-morty-react-pi.vercel.app/</a>

## Como usar

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

3. Abra o endereço exibido pelo Vite no navegador.

4. Digite um número entre 1 e 826 e clique em "Buscar".

## Estrutura do projeto

- `src/App.jsx`: componente principal com a lógica de busca
- `src/components/Input/Input.jsx`: componente de campo de entrada
- `src/components/Button/Button.jsx`: componente de botão reutilizável
- `src/components/Card/Card.jsx`: componente que exibe os dados do personagem
- `src/assets/`: imagens e recursos estáticos

## Observações

- O input deve receber um número válido entre 1 e 826.
- Caso o personagem não seja encontrado, uma mensagem de aviso é exibida.

## Tecnologias

- React
- Vite
- JavaScript
- CSS
