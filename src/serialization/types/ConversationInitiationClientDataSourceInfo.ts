import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataSourceInfoRequest,
  conversationInitiationClientDataSourceInfoResponse,
} from '../../api/types/ConversationInitiationClientDataSourceInfo';
import type { ConversationInitiationClientDataSourceInfoSource } from './ConversationInitiationClientDataSourceInfoSource';

export const ConversationInitiationClientDataSourceInfo: core.serialization.Schema<
  ConversationInitiationClientDataSourceInfo.Raw,
  ElevenLabs.ConversationInitiationClientDataSourceInfo
> = conversationInitiationClientDataSourceInfoResponse;

export declare namespace ConversationInitiationClientDataSourceInfo {
  export interface Raw {
    source?: ConversationInitiationClientDataSourceInfoSource.Raw | null;
    version?: string | null;
  }
}
