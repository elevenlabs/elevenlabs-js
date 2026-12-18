import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationConfigOverrideConfigRequest,
  conversationConfigOverrideConfigResponse,
} from '../../api/types/ConversationConfigOverrideConfig';

export const ConversationConfigOverrideConfig: core.serialization.Schema<
  ConversationConfigOverrideConfig.Raw,
  ElevenLabs.ConversationConfigOverrideConfig
> = conversationConfigOverrideConfigResponse;

export declare namespace ConversationConfigOverrideConfig {
  export interface Raw {
    text_only?: boolean | null;
    max_duration_seconds?: boolean | null;
  }
}
