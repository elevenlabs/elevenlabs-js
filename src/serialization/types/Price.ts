import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { priceRequest, priceResponse } from '../../api/types/Price';
import type { Currency } from './Currency';

export const Price: core.serialization.Schema<Price.Raw, ElevenLabs.Price> = priceResponse;

export declare namespace Price {
  export interface Raw {
    amount: string;
    currency: Currency.Raw;
  }
}
