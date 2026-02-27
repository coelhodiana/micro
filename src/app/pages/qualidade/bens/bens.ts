import { Component, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DadosBens, FormRadioButtonsOptions } from '../../../shared/types/form.types';
import { OPCOES_RADIO } from '../../../shared/enums/form.enums';
import { QualidadeStore } from './../../../shared/store/qualidade';

interface BensForm {
  possuiImovel: FormControl<FormRadioButtonsOptions>;
  valorPatrimonio: FormControl<FormRadioButtonsOptions>;
}


@Component({
  selector: 'app-bens',
  imports: [ReactiveFormsModule],
  templateUrl: './bens.html',
  styleUrl: './bens.scss',
})
export class Bens {
  private storeQualidade = inject(QualidadeStore);
  private fb = inject(NonNullableFormBuilder);

  opcoes = OPCOES_RADIO;

  formulario: FormGroup<BensForm> = this.fb.group({
    possuiImovel: this.fb.control<FormRadioButtonsOptions>('', Validators.required),
    valorPatrimonio: this.fb.control<FormRadioButtonsOptions>('', Validators.required),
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
    this.storeQualidade.atualizarEstado({ bens: this.valorFormulario() as DadosBens });
  });

  private restaurarDaStore(): void {
    const dadosBens = this.storeQualidade.bens();
    if (!dadosBens) {
      return;
    }
    this.formulario.patchValue(dadosBens, { emitEvent: false });
  }
}
