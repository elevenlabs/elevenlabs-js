import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationVoiceRewardModelRequest,
  conversationVoiceRewardModelResponse,
} from '../../api/types/ConversationVoiceRewardModel';

export const ConversationVoiceRewardModel: core.serialization.Schema<
  ConversationVoiceRewardModel.Raw,
  ElevenLabs.ConversationVoiceRewardModel
> = conversationVoiceRewardModelResponse;

export declare namespace ConversationVoiceRewardModel {
  export interface Raw {
    voice_id: string;
    reward_usd_cents: number;
  }
}
