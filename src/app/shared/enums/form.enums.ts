import { FormRadioButtonsOptions } from '../types/form.types';

export enum OpcaoRadioEnum {
  SIM = 'sim',
  NAO = 'não',
  REVISAR = 'revisar',
}

export interface OpcaoRadioUI {
  valor: FormRadioButtonsOptions;
  label: string;
}

export const OPCOES_RADIO: OpcaoRadioUI[] = [
  { valor: OpcaoRadioEnum.SIM, label: 'Sim' },
  { valor: OpcaoRadioEnum.NAO, label: 'Não' },
  { valor: OpcaoRadioEnum.REVISAR, label: 'Revisar' },
];
