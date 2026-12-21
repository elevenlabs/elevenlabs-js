import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerReceptionistUsageRequest,
  resellerReceptionistUsageResponse,
} from '../../api/types/ResellerReceptionistUsage';
import type { ResellerChannelUsage } from './ResellerChannelUsage';
import type { ResellerLlmTokenUsage } from './ResellerLlmTokenUsage';

export const ResellerReceptionistUsage: core.serialization.Schema<
  ResellerReceptionistUsage.Raw,
  ElevenLabs.ResellerReceptionistUsage
> = resellerReceptionistUsageResponse;

export declare namespace ResellerReceptionistUsage {
  export interface Raw {
    channels: ResellerChannelUsage.Raw[];
    llm_tokens: ResellerLlmTokenUsage.Raw[];
    agent_id: string | null;
  }
}
