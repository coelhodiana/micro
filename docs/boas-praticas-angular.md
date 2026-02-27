# Padrões de Desenvolvimento Angular 17+ (Microfrontends)

Este documento contém as diretrizes estritas de desenvolvimento em Angular 17 para este workspace. Ao gerar, refatorar ou sugerir código, você DEVE seguir estas regras obrigatoriamente.

## 0. Escopo e Prioridade
Este documento complementa `boas-praticas-engenharia.md` e `estilos.md`. Em caso de conflito, siga a ordem definida em `boas-praticas-engenharia.md`.
Regras gerais de nomenclatura, idioma, YAGNI e Clean Code devem ser consultadas em `boas-praticas-engenharia.md`.

## Resumo Rápido (IA First)
* Standalone sempre; sem `NgModules`.
* Control Flow novo (`@if`, `@for`, `@switch`) com `track` obrigatório.
* Signals para estado local; `input()`/`output()` para entradas e saídas.

## 1. Arquitetura Base (Standalone)
* **SEMPRE** utilize Standalone Components, Directives e Pipes (`standalone: true`).
* **NUNCA** crie ou utilize `NgModules`, a menos que seja estritamente necessário para integração com bibliotecas legadas específicas.
* **Injeção de Dependências:** Utilize SEMPRE a função `inject()` do `@angular/core` em vez da injeção via construtor. Isso facilita a herança e deixa o código mais limpo.

## 2. Reatividade e Signals
* Priorize o uso de **Signals** (`signal`, `computed`, `effect`) para o gerenciamento de estado local do componente no lugar de `BehaviorSubject` ou variáveis mutáveis comuns.
* **Inputs e Outputs:** Utilize a nova API baseada em Signals (`input()`, `input.required()`, `output()`) introduzida nas versões recentes do Angular.
* Mantenha o uso do `RxJS` prioritariamente para chamadas HTTP e fluxos assíncronos complexos. Para exibir dados de Observables no template, use o pipe `async` ou converta para signal com `toSignal()`.

## 3. Templates e Control Flow
* **NUNCA** utilize diretivas estruturais antigas como `*ngIf`, `*ngFor` ou `*ngSwitch`.
* **SEMPRE** utilize a nova sintaxe de Control Flow do Angular 17:
  * `@if (condicao) { ... } @else { ... }`
  * `@for (item of items; track item.id) { ... } @empty { ... }` (O uso do `track` é OBRIGATÓRIO no `@for`).
  * `@switch (valor) { @case (x) { ... } @default { ... } }`

## 4. Gerenciamento de Estado (Store com Signals)
* **SEMPRE** padronize o estado em serviços (`@Injectable`) utilizando Signals para `data`, `loading` e `error`.
* **Proteção de Estado:** Nunca exponha o `WritableSignal` para os componentes. Exponha o estado apenas como leitura utilizando o método `.asReadonly()` ou via `computed()`.
* **Tratamento de Erros e Loading:** Toda chamada externa deve obrigatoriamente alterar o signal de `isLoading` para `true` no início, para `false` no `finalize`, e preencher o signal de `error` em caso de falha no `catchError`.

## 5. Services e API
* Services devem expor um objeto tipado com `data`, `isLoading` e `error`.
* Incentive o uso de `toSignal()` para consumir `Observable` no componente.
* `isLoading` deve refletir o ciclo de vida da chamada (true antes, false no final).
* `error` deve ser preenchido quando a chamada falhar.

Exemplo (service + store + componente):
```typescript
export interface ResultadoApi<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

buscarUsuario(id: string): Observable<ResultadoApi<Usuario>> {
  return this.http.get<Usuario>(`/api/usuarios/${id}`).pipe(
    map((data) => ({ data, isLoading: false, error: null })),
    startWith({ data: null, isLoading: true, error: null }),
    catchError(() => of({ data: null, isLoading: false, error: 'Falha ao carregar' }))
  );
}

private estado = signal<ResultadoApi<Usuario>>({
  data: null,
  isLoading: false,
  error: null,
});

usuario = computed(() => this.estado().data);
isLoading = computed(() => this.estado().isLoading);
error = computed(() => this.estado().error);

carregarUsuario(id: string): void {
  this.estado.update((valorAtual) => ({ ...valorAtual, isLoading: true, error: null }));

  this.buscarUsuario(id).subscribe((resultado) => {
    this.estado.set(resultado);
  });
}

resultado = toSignal(this.servico.buscarUsuario(id), {
  initialValue: { data: null, isLoading: true, error: null },
});
```

## 6. Formulários Reativos (Reactive Forms)
* **SEMPRE** utilize Reactive Forms (`ReactiveFormsModule`). **NUNCA** utilize Template-driven forms (`FormsModule` / `ngModel`).
* Utilize formulários estritamente tipados (Typed Forms).
* Injete e utilize o `NonNullableFormBuilder` (ou `FormBuilder`) via `inject()` para criar os `FormGroup`.
* Use o nome `fb` para a instância do FormBuilder (padrão comum na comunidade Angular).
* Validações visuais no template devem usar as diretivas de Control Flow (`@if`) verificando propriedades como `invalid`, `touched` e `dirty`.

## 7. Performance e Lazy Loading
* Utilize **Deferrable Views** (`@defer`) para carregar componentes pesados, modais, ou blocos de UI que não são visíveis no carregamento inicial.

## 8. Padrões da Comunidade Angular
* **Change Detection OnPush:** Use `ChangeDetectionStrategy.OnPush` por padrão para reduzir renders e efeitos colaterais.
* **Separacao de Responsabilidade:** Prefira componentes *Smart/Container* para orquestracao e *Dumb/Presentational* apenas para exibicao.
* **Estrutura por Feature:** Organize pastas por feature (ex: `pages/qualidade`) e use `shared` apenas para reutilizacao real.
* **Servicos Enxutos:** Servicos de API devem conter apenas chamadas HTTP e transformacoes simples.
* **Evite Logica no Template:** Mova calculos para `computed()` ou metodos puros.
* **Desinscricao Automatica:** Use `takeUntilDestroyed()` para observables em componentes.

---

## Exemplo de Arquitetura Esperada (Store + Componente com Formulário)

### 1. Exemplo de Store (usuario.store.ts)
```typescript
import { Injectable, signal, computed, inject } from '@angular/core';
import { UsuarioService } from './usuario.service'; // Serviço HTTP padrão
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';

export interface UsuarioState {
  data: any | null;
  isLoading: boolean;
  error: string | null;
}

@Injectable({ providedIn: 'root' })
export class UsuarioStore {
  private api = inject(UsuarioService);

  // Estado privado
  private state = signal<UsuarioState>({
    data: null,
    isLoading: false,
    error: null
  });

  // Seletores públicos (Somente Leitura)
  usuario = computed(() => this.state().data);
  isLoading = computed(() => this.state().isLoading);
  error = computed(() => this.state().error);

  carregarUsuario(id: string) {
    this.state.update(s => ({ ...s, isLoading: true, error: null }));

    this.api.getUsuario(id).pipe(
      catchError(err => {
        this.state.update(s => ({ ...s, error: 'Falha ao carregar usuário' }));
        return of(null);
      }),
      finalize(() => this.state.update(s => ({ ...s, isLoading: false })))
    ).subscribe(res => {
      if (res) {
        this.state.update(s => ({ ...s, data: res }));
      }
    });
  }
}
