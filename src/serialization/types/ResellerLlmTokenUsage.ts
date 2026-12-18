import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerLlmTokenUsageRequest,
  resellerLlmTokenUsageResponse,
} from '../../api/types/ResellerLlmTokenUsage';
import type { Llm } from './Llm';
import type { LlmChargeType } from './LlmChargeType';

export const ResellerLlmTokenUsage: core.serialization.Schema<
  ResellerLlmTokenUsage.Raw,
  ElevenLabs.ResellerLlmTokenUsage
> = resellerLlmTokenUsageResponse;

export declare namespace ResellerLlmTokenUsage {
  export interface Raw {
    charge_type: LlmChargeType.Raw;
    model: Llm.Raw | null;
    quantity: number;
  }
}
