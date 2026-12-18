import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationConfigOverrideRequest,
  conversationConfigOverrideResponse,
} from '../../api/types/ConversationConfigOverride';

export const ConversationConfigOverride: core.serialization.Schema<
  ConversationConfigOverride.Raw,
  ElevenLabs.ConversationConfigOverride
> = conversationConfigOverrideResponse;

export declare namespace ConversationConfigOverride {
  export interface Raw {
    text_only?: boolean | null;
    max_duration_seconds?: number | null;
  }
}
