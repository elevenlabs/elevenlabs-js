import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationSourceInfoRequest,
  conversationInitiationSourceInfoResponse,
} from '../../api/types/ConversationInitiationSourceInfo';
import type { ConversationInitiationSource } from './ConversationInitiationSource';

export const ConversationInitiationSourceInfo: core.serialization.Schema<
  ConversationInitiationSourceInfo.Raw,
  ElevenLabs.ConversationInitiationSourceInfo
> = conversationInitiationSourceInfoResponse;

export declare namespace ConversationInitiationSourceInfo {
  export interface Raw {
    source?: ConversationInitiationSource.Raw | null;
    version?: string | null;
  }
}
