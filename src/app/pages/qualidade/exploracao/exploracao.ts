import { Component, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DadosExploracao, FormRadioButtonsOptions } from '../../../shared/types/form.types';
import { OPCOES_RADIO } from '../../../shared/enums/form.enums';
import { QualidadeStore } from '../../../shared/store/qualidade';

interface ExploracaoForm {
  objetivo: FormControl<FormRadioButtonsOptions>;
  prazoMeses: FormControl<FormRadioButtonsOptions>;
}


@Component({
  selector: 'app-exploracao',
  imports: [ReactiveFormsModule],
  templateUrl: './exploracao.html',
  styleUrl: './exploracao.scss',
})
export class Exploracao {
  private fb = inject(NonNullableFormBuilder);
  private storeQualidade = inject(QualidadeStore);

  opcoes = OPCOES_RADIO;

  formulario: FormGroup<ExploracaoForm> = this.fb.group({
    objetivo: this.fb.control<FormRadioButtonsOptions>('', Validators.required),
    prazoMeses: this.fb.control<FormRadioButtonsOptions>('', Validators.required),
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
    this.storeQualidade.atualizarEstado({
      exploracao: this.valorFormulario() as DadosExploracao,
    });
  });

  private restaurarDaStore(): void {
    const dadosExploracao = this.storeQualidade.exploracao();
    if (!dadosExploracao) {
      return;
    }
    this.formulario.patchValue(dadosExploracao, { emitEvent: false });
  }
}
