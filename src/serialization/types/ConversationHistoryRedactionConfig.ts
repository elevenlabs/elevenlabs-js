import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryRedactionConfigRequest,
  conversationHistoryRedactionConfigResponse,
} from '../../api/types/ConversationHistoryRedactionConfig';
import type { ConfigEntityType } from './ConfigEntityType';

export const ConversationHistoryRedactionConfig: core.serialization.Schema<
  ConversationHistoryRedactionConfig.Raw,
  ElevenLabs.ConversationHistoryRedactionConfig
> = conversationHistoryRedactionConfigResponse;

export declare namespace ConversationHistoryRedactionConfig {
  export interface Raw {
    enabled?: boolean | null;
    entities?: ConfigEntityType.Raw[] | null;
    excluded_data_collection_ids?: string[] | null;
  }
}
