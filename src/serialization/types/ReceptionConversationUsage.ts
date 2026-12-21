import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionConversationUsageRequest,
  receptionConversationUsageResponse,
} from '../../api/types/ReceptionConversationUsage';
import type { ReceptionUsageState } from './ReceptionUsageState';
import type { ResellerChannelUsage } from './ResellerChannelUsage';
import type { ResellerLlmTokenUsage } from './ResellerLlmTokenUsage';

export const ReceptionConversationUsage: core.serialization.Schema<
  ReceptionConversationUsage.Raw,
  ElevenLabs.ReceptionConversationUsage
> = receptionConversationUsageResponse;

export declare namespace ReceptionConversationUsage {
  export interface Raw {
    channels: ResellerChannelUsage.Raw[];
    llm_tokens: ResellerLlmTokenUsage.Raw[];
    state: ReceptionUsageState.Raw | null;
  }
}
