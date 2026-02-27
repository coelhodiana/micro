# Checklist de Code Review (Angular 17+)

Use este checklist antes de aprovar um PR. Foque em legibilidade, estabilidade e aderencia aos padroes do projeto.

## 1. Arquitetura e Responsabilidade
- O componente faz apenas ligacao entre view e dados (sem logica de negocio complexa)
- Servicos/store concentram a logica de negocio e estado
- Nao ha sobreposicao de responsabilidades entre camadas

## 2. Clean Code e YAGNI
- O codigo e simples e direto, sem abstracoes desnecessarias
- Funcoes com nomes claros e verbos no infinitivo
- Sem `else`; uso de guard clauses
- Sem `any`

## 3. Nomeacao e Idioma
- Identificadores em pt-BR, sem abreviacoes
- Identificadores sem acentos (ASCII)
- Termos tecnicos mantidos em ingles quando aplicavel (ex: `payload`, `store`, `request`)

## 4. Angular 17+ (Patterns)
- Standalone components (sem `NgModules`)
- `inject()` para DI
- `input()`/`output()` para entradas/saidas
- Control Flow novo (`@if`, `@for`, `@switch`) com `track` obrigatorio

## 5. Forms
- Reactive Forms tipados
- Uso de `NonNullableFormBuilder` com `fb`
- Validacoes no template usando `@if` com `invalid`, `touched`, `dirty`

## 6. Validacao de Formularios
- Mensagens de erro claras e vinculadas ao campo
- Estados `invalid` e `touched` tratados no template
- Nao ha validacao duplicada no componente e no template

## 7. Signals e Estado
- Signals para estado local
- Store com signals expostos apenas como leitura
- Sem mutacao direta de estado fora da store

## 8. Performance e UX
- Uso de `OnPush` quando aplicavel
- `@defer` para blocos pesados
- Evitar logica pesada no template

## 9. Estilo (SCSS)
- BEM aplicado
- Sem seletores globais ou `!important`
- Flexbox para layout linear, Grid para duas dimensoes

## 10. Acessibilidade
- Foco visivel (`:focus-visible`) em elementos interativos
- Rotulos associados a inputs
- Texto com contraste adequado

## 11. Testes e Regressao
- Alteracoes com risco tem teste ou justificativa
- Nenhuma regressao visual evidente

---

Se um item nao se aplica, registre o motivo no PR.
