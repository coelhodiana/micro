# Padrões de Qualidade de Código e Engenharia de Software (Angular 17+)

Este documento estabelece as regras inegociáveis de arquitetura e escrita de código para este projeto. Todo o código escrito, refatorado ou gerado por IA DEVE respeitar rigorosamente os princípios de **Clean Code**, **YAGNI** e **Object Calisthenics** detalhados abaixo.

## Resumo Rápido (IA First)
* Prioridade: `boas-praticas-engenharia.md` > `patterns.md` > `estilos.md`.
* Prioridade de princípios: Clean Code > YAGNI > Object Calisthenics.
* Sem `else`; use guard clauses.
* Não use `any`.
* Identificadores em pt-BR sem acentos; acentos apenas em strings de UI.
* Use `store` para estado compartilhado.
* Evite abstrações prematuras (YAGNI).

## 0. Prioridade e Conflitos (Obrigatório)
Em caso de conflito entre documentos, siga esta ordem:
1. `boas-praticas-engenharia.md`
2. `patterns.md`
3. `estilos.md`

Se houver conflito entre regra e código existente, a regra vence e o código deve ser ajustado.

## 1. Clean Code (Prioridade Máxima)
As regras de Clean Code têm prioridade sobre YAGNI e Object Calisthenics.

## 2. YAGNI (You Aren't Gonna Need It) & KISS
O objetivo é evitar "Over-engineering" (engenharia excessiva) e abstrações prematuras.

* **Sem Generalizações Prematuras:** Não crie componentes ou serviços "genéricos" a pensar que "podem ser úteis no futuro". Construa o componente para resolver o problema atual. Só transforme um componente num componente partilhado (UI Kit) quando houver pelo menos 3 casos de uso reais no projeto.
* **Complexidade de Estado:** Não crie Stores globais ou serviços de estado complexos se o dado for usado apenas num único componente. Utilize o estado local com `signal()` até que a partilha de estado seja estritamente necessária.
* **Mantenha Simples:** Se uma transformação de dados puder ser feita com métodos nativos de arrays (`map`, `filter`, `reduce`), não importe bibliotecas externas ou crie pipes complexos.

## 3. Object Calisthenics (Regras de Ouro para TypeScript/Angular)
Estas regras forçam a criação de código orientado a objetos e reativo de forma limpa e manutenível.

* **Regra 1: Apenas um nível de indentação por método.** Extraia blocos de lógica complexa para métodos privados. Se tem um `if` dentro de um `for` dentro de um `subscribe`, o seu método está a fazer demasiado.
* **Regra 2: NUNCA utilize a palavra-chave `else`.**
  Utilize SEMPRE *Early Returns* (Guard Clauses). Valide as condições de erro no topo da função e retorne imediatamente. O "caminho feliz" (happy path) deve ser sempre o fluxo principal na raiz da função.
* **Regra 3: Coleções encapsuladas.**
  Nunca exponha arrays mutáveis (ex: `WritableSignal<Array>`) diretamente aos componentes. Encapsule-os num serviço ou Store e exponha apenas métodos para os manipular e um `computed()` ou `.asReadonly()` para leitura.
* **Regra 4: Não abrevie nomes.**
  É estritamente proibido usar nomes como `idx`, `req`, `res`, `usr`, `err`, `btn`. Utilize nomes descritivos: `index`, `request`, `response`, `usuario`, `erro`, `botao`. O código deve ser lido de forma fluida.
* **Regra 5: Mantenha as entidades pequenas.**
  Nenhum componente Angular (`.ts` e `.html` combinados) deve ultrapassar as 200-250 linhas. Se for maior que isso, divida-o em componentes mais pequenos (Smart/Dumb components).

## 4. Clean Code no Ecossistema Angular

* **Responsabilidade Única (SRP):**
  * **Componentes (`.component.ts`):** Servem APENAS para ligar a view (HTML) aos dados e reagir a eventos do utilizador. Não devem conter lógica de negócio complexa, formatações de dados ou chamadas HTTP diretas.
  * **Serviços (`.service.ts` / `.store.ts`):** São responsáveis por toda a lógica de negócio, chamadas à API e gestão de estado.
* **Nomes Reveladores de Intenção:**
  Variáveis booleanas ou Signals devem fazer uma pergunta.
  * *Mau:* `loading = signal(false);` | `ativo = signal(true);`
  * *Bom:* `isLoading = signal(false);` | `isAtivo = signal(true);` ou `hasError = signal(false);`
* **Zero Magic Numbers e Magic Strings:**
  Não espalhe valores fixos pelo código. Extraia-os para constantes descritivas, `Enums` ou ficheiros de configuração.
  * *Mau:* `if (status === 2)`
  * *Bom:* `if (status === StatusContrato.APROVADO)`
* **Evite Comentários Redundantes:**
  O código deve explicar *O QUÊ* está a ser feito. Os comentários devem ser usados apenas para explicar o *PORQUÊ* de uma decisão arquitetural bizarra ou um contorno (workaround) de um bug de terceiros.

### Código como Narrativa (Detalhamento)
O código deve contar uma história clara, com fluxo simples e nomes que explicam a intenção. O leitor deve entender o objetivo sem precisar de contexto extra.

Exemplo (Angular + forms):

Ruim:
```typescript
salvar() {
  if (!this.formulario.valid) {
    return;
  }
  this.api.salvar(this.formulario.value).subscribe(() => {
    this.formulario.reset();
  });
}
```

Bom:
```typescript
salvarFormulario(): void {
  if (this.formulario.invalid) {
    return;
  }
  const dadosFormulario = this.formulario.getRawValue();
  this.salvarDados(dadosFormulario);
}

private salvarDados(dados: DadosFormulario): void {
  this.api.salvar(dados).subscribe(() => {
    this.formulario.reset();
  });
}
```

Regras práticas:
* Prefira nomes que expliquem o objetivo da função.
* Separe validação, obtenção de dados e efeitos colaterais.
* O caminho principal deve ser o mais direto possível.

## 5. Tipagem Estrita e Null Safety
* **A Morte do `any`:** O uso da tipagem `any` é absolutamente proibido. Se não souber o tipo exato proveniente de uma API, utilize `unknown` e faça a validação de tipo em tempo de execução.
* **Tratamento de Nulos:** Valide sempre a existência de valores antes de aceder às suas propriedades usando o Optional Chaining (`?.`) e o Nullish Coalescing Operator (`??`).

---

## 6. Exemplo Prático: Antes e Depois

### O que NÃO fazer (Anti-padrão):
```typescript
processar(user: any) {
  if (user != null) {
    if (user.status == 1) {
      // lógica extensa e misturada
      this.api.save(user);
    } else {
      console.log('erro');
    }
  }
}

## 7. Idioma e Nomenclatura (Português - pt-BR)
ATENÇÃO IA: O idioma oficial para a escrita de código neste projeto é o Português do Brasil (pt-BR).

* **Código em Português:** Todas as variáveis, funções, classes, métodos, interfaces, tipos e propriedades DEVEM ser nomeadas em pt-BR de forma clara e descritiva.
* **Proibição de "Spanglish":** É terminantemente proibido misturar inglês e português no mesmo nome ou no mesmo escopo.
  * *Incorreto:* `getUser`, `fetchContratos`, `isAtivo`, `hasErro`, `updateValor`
  * *Correto:* `obterUsuario`, `buscarContratos`, `estaAtivo` (ou apenas `ativo`), `temErro` (ou `comErro`), `atualizarValor`
* **Exceções Estritas (Termos Universais):** Mantenha em inglês APENAS os termos técnicos de infraestrutura ou do framework que não possuem tradução prática ou que são padrões absolutos de mercado (ex: `framework`, `payload`, `token`, `hash`, `request`, `response`, `mock`, `isLoading`, `Store`).
* **Uso de Store (Nomenclatura):** Utilize o termo `store` em vez de `armazem` para nomes de variáveis, métodos e funções relacionados a gerenciamento de estado (ex: `storeQualidade`, `restaurarDaStore`, `sincronizarParaStore`).
* **Verbos no Infinitivo para Ações:** Nomes de funções e métodos que executam ações devem sempre começar com um verbo no infinitivo em português (ex: `calcularTaxa`, `validarFormulario`, `enviarDados`).
* **ASCII em Identificadores:** Nomes de variáveis, funções, classes e tipos devem evitar acentos para manter compatibilidade. Acentos são permitidos apenas em strings de UI (labels, textos de tela).

## 8. Checklist para IA (Obrigatório)
Antes de finalizar uma mudança, valide:
* Código como uma narrativa, focando em legibilidade, simplicidade e intenção clara para facilitar a manutenção.
* O código segue YAGNI e não adiciona abstrações desnecessárias.
* Não existe `else` em métodos; use guard clauses.
* Identificadores estão em pt-BR sem abreviações e sem acentos.
* Strings de UI podem ter acentos e devem estar consistentes com a UX.
* Nenhum `any` foi introduzido.
* Regras de `patterns.md` e `estilos.md` foram respeitadas.
