import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerTierResponseRequest,
  resellerTierResponseResponse,
} from '../../api/types/ResellerTierResponse';
import type { ResellerTierEconomics } from './ResellerTierEconomics';
import type { ResellerTierResponseCurrency } from './ResellerTierResponseCurrency';

export const ResellerTierResponse: core.serialization.Schema<
  ResellerTierResponse.Raw,
  ElevenLabs.ResellerTierResponse
> = resellerTierResponseResponse;

export declare namespace ResellerTierResponse {
  export interface Raw {
    tier_id: string;
    display_name: string;
    currency: ResellerTierResponseCurrency.Raw;
    tier_economics: ResellerTierEconomics.Raw;
  }
}
