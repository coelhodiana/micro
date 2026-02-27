# Regras de Estilo (Angular 17+)

Este documento define as regras de estilo para este projeto. Siga estas diretrizes ao criar ou modificar qualquer SCSS.

## 0. Escopo e Prioridade
Este documento trata apenas de estilos. Em caso de conflito com `boas-praticas-engenharia.md` ou `patterns.md`, siga a ordem de prioridade definida em `boas-praticas-engenharia.md`.
Regras gerais de idioma e nomenclatura estão em `boas-praticas-engenharia.md`.

## Resumo Rápido (IA First)
* BEM obrigatório (bloco, elemento, modificador).
* Flexbox para layout linear; Grid para layout em duas dimensões.
* Evite globais, `!important` e IDs para estilo.

## 1. Metodologia BEM (Obrigatório)
* **Bloco:** `.cartao`, `.formulario`, `.botao`
* **Elemento:** `.cartao__titulo`, `.formulario__campo`, `.botao__icone`
* **Modificador:** `.botao--primario`, `.cartao--destaque`, `.formulario--compacto`

Regras:
* Um bloco por arquivo de componente.
* Elementos não devem existir fora do bloco.
* Modificadores nunca substituem a classe base do bloco.

## 2. Estrutura do SCSS por Componente
* Um arquivo `.scss` por componente.
* Evite seletores globais.
* Evite `!important`.
* Evite IDs para estilo.

Exemplo:
```scss
.formulario {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.formulario__campo {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.formulario--compacto {
  gap: 8px;
}
```

## 3. Flexbox e Grid
Use **Flexbox** para layouts lineares (linha/coluna). Use **Grid** para layouts em duas dimensões.

Flexbox:
```scss
.lista {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
```

Grid:
```scss
.grade {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 16px;
}
```

## 4. Responsividade
* Mobile-first.
* Evite `px` fixo para layout; prefira `rem` e `%`.
* Use media queries apenas quando necessário.

Exemplo:
```scss
.grade {
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .grade {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

## 5. Acessibilidade Básica
* Use `:focus-visible` para estados de foco.
* Garantir contraste adequado entre texto e fundo.

Exemplo:
```scss
.botao:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
```

## 6. Nomenclatura
* Nomes em pt-BR, alinhados com o HTML do componente.
* Evite abreviações.

---

Se precisar de variáveis globais (cores, espaços), criar um arquivo `src/styles/_tokens.scss` e importar quando necessário.
