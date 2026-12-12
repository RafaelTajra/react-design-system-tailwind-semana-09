# Design System com Tailwind - Semana 09

Projeto desenvolvido como entregável da disciplina de Desenvolvimento de Interfaces Dinâmicas e Reativas.

## Objetivo

Criar uma biblioteca de componentes React reutilizáveis, estilizados com Tailwind CSS e configurados por props, dando continuidade à atividade da Semana 06.

## Tecnologias utilizadas

- React e JSX
- Vite
- Tailwind CSS 3.4
- PostCSS e Autoprefixer
- JavaScript ES6+

## Estrutura do projeto

```text
react-design-system-tailwind-semana-09/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Card/Card.jsx
        ├── Button/Button.jsx
        ├── Badge/Badge.jsx
        ├── Input/Input.jsx
        └── Alert/Alert.jsx
```

## Parte 1 - Configuração do Tailwind

Foi utilizada a versão 3.4 do Tailwind para atender à estrutura solicitada na atividade. O arquivo `tailwind.config.js` define os caminhos que serão analisados durante a geração do CSS:

```js
content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}']
```

O arquivo `src/index.css` contém as diretivas `@tailwind base`, `@tailwind components` e `@tailwind utilities`, sendo importado no `main.jsx`. O PostCSS processa o Tailwind e o Autoprefixer.

## Parte 2 - Biblioteca UI

| Componente | Props principais | Variantes |
| --- | --- | --- |
| Button | variant, children, type, disabled, onClick | primary, secondary, danger |
| Badge | variant, children | neutral, success, warning, error |
| Input | label, variant, message, value, onChange | default, success, error |
| Card | titulo, descricao, children, variant | default, featured |
| Alert | titulo, variant, children | success, error, warning |

O Card preserva as props `titulo` e `descricao` da Semana 06, substituindo as classes CSS tradicionais pelas classes utilitárias do Tailwind. A prop `children` permite incluir conteúdos diferentes sem duplicar o componente.

Exemplo de reutilização:

```jsx
<Button variant="primary">Salvar</Button>
<Button variant="danger">Excluir</Button>
<Badge variant="success">Ativo</Badge>
<Card titulo="Exemplo" descricao="Um card reutilizável." />
```

As variantes são definidas em objetos com classes completas. Isso evita construir classes como `bg-${cor}-500`, que podem não ser detectadas durante a geração do CSS do Tailwind.

O formulário de demonstração utiliza `useState` para controlar os campos, valida um nome com pelo menos dois caracteres e verifica o formato do e-mail. O cadastro é apenas simulado, sem banco de dados ou envio de informações.

## Parte 3 - Componente Alert

O componente recebe a prop `variant` e seleciona as classes de fundo, borda e texto correspondentes:

- `success`: verde, para operações bem-sucedidas;
- `error`: vermelho, para erros;
- `warning`: amarelo, para avisos.

```jsx
<Alert variant="success" titulo="Sucesso">Dados validados.</Alert>
<Alert variant="error" titulo="Erro">Verifique os campos.</Alert>
<Alert variant="warning" titulo="Atenção">Revise os dados.</Alert>
```

A demonstração inclui os três exemplos e um alerta que muda conforme as ações do usuário.

## Parte 4 - Reflexão

### Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?

O Tailwind permite estilizar os componentes diretamente no JSX utilizando classes utilitárias. Uma das principais vantagens é a agilidade no desenvolvimento, pois não é necessário criar uma classe CSS específica para cada elemento. Também facilita a consistência visual, já que cores, espaçamentos e tamanhos seguem uma escala compartilhada. A reutilização de componentes e suas variantes ajuda a manter os estilos organizados. Além disso, o Tailwind gera CSS com base nas classes detectadas nos arquivos do projeto.

Por outro lado, o uso de muitas classes pode deixar o JSX mais longo e dificultar a leitura. Existe uma curva de aprendizado para conhecer as classes disponíveis, e algumas estilizações específicas podem ser mais simples com CSS tradicional. Também é preciso configurar a ferramenta corretamente e ter cuidado ao trabalhar com classes dinâmicas.

No CSS tradicional, a separação entre estrutura e estilo pode facilitar a leitura do JSX e permitir maior liberdade em regras específicas. Porém, em projetos grandes, pode haver repetição de estilos, conflitos de nomes e dificuldade para manter um padrão visual. As duas abordagens são válidas; em um design system React, a combinação de componentes reutilizáveis e classes utilitárias é uma forma prática de manter consistência sem repetir a lógica visual.

## Como executar

Com Node.js 22 e npm instalados:

```bash
npm install
npm run dev
```

Abra o endereço informado no terminal (normalmente `http://localhost:5173`).

Para gerar o build de produção:

```bash
npm run build
```

## Referências

- [Tailwind CSS v3 com Vite](https://v3.tailwindcss.com/docs/guides/vite)
- [Configuração de conteúdo](https://v3.tailwindcss.com/docs/content-configuration)
- [React](https://react.dev/)

## Autor

Rafael Tajra
