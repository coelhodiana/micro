# Microfrontend com Angular (Web Component)

Este documento descreve o padrao de microfrontend usando Angular como Web Component (Custom Elements).

## 1. Objetivo
- Entregar microfrontends isolados, carregados de forma independente.
- Expor o Angular como Web Component para integracao em outros hosts.

## 2. Build e Empacotamento
- Use `@angular/elements` para registrar o componente.
- Exporte um bundle unico e estavel para consumo externo.
- Mantenha `baseHref` e assets relativos ao bundle.

## 3. Registro do Custom Element
- O componente raiz deve ser registrado com `customElements.define`.
- O `selector` deve ser estavel e versionado quando necessario.

Exemplo:
```typescript
const elemento = createCustomElement(AppComponent, { injector });
customElements.define('micro-app', elemento);
```

## 4. Encapsulamento
- Prefira `ViewEncapsulation.ShadowDom` quando o host permitir.
- Evite estilos globais e conflitos de CSS.
- Use BEM no SCSS dos componentes.

## 5. Comunicacao com o Host
- Use atributos e propriedades tipadas para entrada de dados.
- Use eventos DOM customizados para saidas.

Exemplo:
```typescript
this.elemento.dispatchEvent(new CustomEvent('evento', { detail: payload }));
```

## 6. Versao e Compatibilidade
- Versione o nome do elemento quando houver breaking changes.
- Mantenha changelog e contrato de eventos/props.

## 7. Performance
- Carregue o bundle sob demanda.
- Evite dependencias pesadas no bundle principal.
- Use `@defer` para blocos de UI nao visiveis no inicio.

## 8. Estado e Dados
- Use store local com signals.
- Nao acople diretamente a APIs do host.
- Prefira contratos de dados via props e eventos.

## 9. Observabilidade
- Log com nivel e contexto do microfrontend.
- Evite logs em loops de renderizacao.

---

Se houver conflito com `boas-praticas-engenharia.md`, aquele documento tem prioridade.
