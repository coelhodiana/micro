import { Component, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Exploracao } from '../exploracao/exploracao';
import { Bens } from '../bens/bens';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { QualidadeStore } from '../../../shared/store/qualidade';
import { DadosDecisao, FormRadioButtonsOptions } from '../../../shared/types/form.types';
import { OPCOES_RADIO } from '../../../shared/enums/form.enums';

interface DecisaoForm {
  aprovado: FormControl<FormRadioButtonsOptions>;
  limiteSugerido: FormControl<FormRadioButtonsOptions>;
  taxaJuros: FormControl<FormRadioButtonsOptions>;
  observacao: FormControl<FormRadioButtonsOptions>;
  codigoGerente: FormControl<FormRadioButtonsOptions>;
}


@Component({
  selector: 'app-decisao',
  imports: [Exploracao, Bens, ReactiveFormsModule],
  templateUrl: './decisao.html',
  styleUrl: './decisao.scss',
})
export class Decisao {
  private fb = inject(NonNullableFormBuilder);
  private storeQualidade = inject(QualidadeStore);

  opcoes = OPCOES_RADIO;

  formulario: FormGroup<DecisaoForm> = this.fb.group({
    aprovado: this.fb.control<FormRadioButtonsOptions>('', Validators.required),
    limiteSugerido: this.fb.control<FormRadioButtonsOptions>('', Validators.required),
    taxaJuros: this.fb.control<FormRadioButtonsOptions>('', Validators.required),
    observacao: this.fb.control<FormRadioButtonsOptions>('', Validators.required),
    codigoGerente: this.fb.control<FormRadioButtonsOptions>('', Validators.required),
  });

  private valorFormulario = toSignal(this.formulario.valueChanges);

  constructor() {
    this.restaurarDaStore();
  }

  private sincronizarParaStore = effect(() => {
    if (!this.valorFormulario()) {
      return;
    }
    if (!this.formulario.dirty) {
      return;
    }
    this.storeQualidade.atualizarEstado({ decisao: this.valorFormulario() as DadosDecisao });
  });

  private restaurarDaStore(): void {
    const dadosDecisao = this.storeQualidade.decisao();
    if (!dadosDecisao) {
      return;
    }
    this.formulario.patchValue(dadosDecisao, { emitEvent: false });
  }
}
