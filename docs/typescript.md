# Regras de TypeScript (Angular 17+)

Este documento define regras de TypeScript para o projeto, focando em legibilidade, segurança de tipos e consistência com os padrões de engenharia.

## 1. Tipagem Estrita
- `any` é proibido.
- Use `unknown` quando o tipo for incerto.
- Prefira tipos literais e `type` para uniões pequenas.

## 2. Null Safety
- Use optional chaining (`?.`) e nullish coalescing (`??`).
- Não force `!` (non-null assertion) sem justificativa.

## 3. Nomes e Estrutura
- Identificadores em pt-BR e sem acentos.
- Métodos com verbos no infinitivo.
- Evite abreviações.

## 4. Tipos Compartilhados
- Centralize tipos em `src/app/shared/types`.
- Evite tipos locais duplicados quando já existir definição global.

## 5. Interfaces vs Types
- `interface` para contratos de objetos que podem ser estendidos.
- `type` para uniões e tipos compostos.

## 6. Enums e Constantes
- Use `const` e `as const` para listas de valores fixos.
- Use `enum` apenas quando houver necessidade semântica clara.

## 7. Funcoes
- Funções devem ter tipo de retorno explícito quando não for óbvio.
- Parametros devem ser tipados.

## 8. Colecoes
- Evite arrays mutaveis expostos; prefira `readonly`.
- Use `map`, `filter`, `reduce` para transformações simples.

## 9. Boas Praticas Gerais
- Evite casts desnecessários.
- Prefira `const` a `let`.
- Evite side effects fora de métodos dedicados.

## 10. Exemplos (Angular)

### Forms tipados
```typescript
interface FormularioExemplo {
	status: FormControl<'ativo' | 'inativo'>;
}

formulario: FormGroup<FormularioExemplo> = this.fb.group({
	status: this.fb.control<'ativo' | 'inativo'>('ativo', Validators.required),
});
```

### Guard Clauses
```typescript
salvarFormulario(): void {
	if (this.formulario.invalid) {
		return;
	}
	const dados = this.formulario.getRawValue();
	this.salvarDados(dados);
}
```

### Signals
```typescript
contador = signal(0);

incrementarContador(): void {
	this.contador.update((valorAtual) => valorAtual + 1);
}
```

### Store com Signals (Leitura apenas)
```typescript
private estado = signal<{ total: number }>({ total: 0 });

total = computed(() => this.estado().total);

atualizarTotal(novoTotal: number): void {
	this.estado.update((estadoAtual) => ({ ...estadoAtual, total: novoTotal }));
}
```

---

Se houver conflito com `boas-praticas-engenharia.md`, aquele documento tem prioridade.
