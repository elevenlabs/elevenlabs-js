import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { currency } from '../../api/types/Currency';

export const Currency: core.serialization.Schema<Currency.Raw, ElevenLabs.Currency> = currency;

export declare namespace Currency {
  export type Raw = 'usd' | 'eur' | 'inr' | 'pln' | 'gbp';
}
