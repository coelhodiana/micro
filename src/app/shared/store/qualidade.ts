import { computed, Injectable, signal } from '@angular/core';
import { FormularioState } from '../types/form.types';

@Injectable({
  providedIn: 'root',
})
export class QualidadeStore {
  private state = signal<FormularioState>({
    bens: { possuiImovel: '', valorPatrimonio: ''},
    exploracao: { objetivo: '', prazoMeses: ''},
    decisao: {
      aprovado: '',
      limiteSugerido: '',
      taxaJuros: '',
      observacao: '',
      codigoGerente: '',
    },
  });

  stateForm = computed(() => this.state());
  exploracao = computed(() => this.state().exploracao);
  bens = computed(() => this.state().bens);
  decisao = computed(() => this.state().decisao);

  atualizarEstado(novoEstado: Partial<FormularioState>) {
    this.state.update((estadoAtual) => ({
      ...estadoAtual,
      ...novoEstado,
    }));
  }
}
