import * as core from '../../core';
import { ConfigEntityType, configEntityType } from './ConfigEntityType';

export interface ConversationHistoryRedactionConfig {
  /** Whether conversation history redaction is enabled */
  enabled?: boolean;
  /** The entities to redact from the conversation transcript, audio and analysis. Use top-level types like 'name', 'email_address', or dot notation for specific subtypes like 'name.full_name'. */
  entities?: ConfigEntityType[];
  /** Data collection item IDs whose extracted values are not redacted. Their rationales are still redacted. */
  excludedDataCollectionIds?: string[];
}
/**
 * zurg schema for the ConversationHistoryRedactionConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryRedactionConfig: core.serialization.Schema<
  any,
  ConversationHistoryRedactionConfig
> = core.serialization.object({
  enabled: core.serialization.boolean().optional(),
  entities: core.serialization.list(core.serialization.lazy(() => configEntityType)).optional(),
  excludedDataCollectionIds: core.serialization.property(
    'excluded_data_collection_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const conversationHistoryRedactionConfigResponse = conversationHistoryRedactionConfig;
export const conversationHistoryRedactionConfigRequest = conversationHistoryRedactionConfig;
