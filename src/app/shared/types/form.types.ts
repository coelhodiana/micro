import { FormControl } from "@angular/forms";

export type FormRadioButtonsOptions = 'sim' | 'não' | 'revisar' | '';

export interface DadosExploracao {
  objetivo: FormRadioButtonsOptions
  prazoMeses: FormRadioButtonsOptions
}

export interface DadosBens {
  valorPatrimonio: FormRadioButtonsOptions
  possuiImovel: FormRadioButtonsOptions
}

export interface DadosDecisao {
  aprovado: FormRadioButtonsOptions;
  limiteSugerido: FormRadioButtonsOptions;
  taxaJuros: FormRadioButtonsOptions;
  observacao: FormRadioButtonsOptions;
  codigoGerente: FormRadioButtonsOptions;
}

export interface FormularioState {
  exploracao: DadosExploracao;
  bens: DadosBens;
  decisao: DadosDecisao;
}
