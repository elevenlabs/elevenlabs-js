import * as core from '../../core';
import { ClientToolResultItemType, clientToolResultItemType } from './ClientToolResultItemType';
import {
  ClientToolResultItemErrorType,
  clientToolResultItemErrorType,
} from './ClientToolResultItemErrorType';
import { FileContentPart, fileContentPart } from './FileContentPart';

/**
 * A `client_tool_result` whose `type` is required, so that it can share `input` with other items.
 */
export interface ClientToolResultItem {
  type: 'client_tool_result';
  /** ID of the tool call this result corresponds to. */
  toolCallId: string;
  result: string;
  isError: boolean;
  /** Optional category for the failure reason. When set, `is_error` is treated as true. `user_rejected` is special-cased to mark the tool as not having been called. */
  errorType?: ClientToolResultItemErrorType;
  /** Files that the tool returned, such as images, up to 5. The agent sees them with the tool result. They do not count toward the input size limit. */
  files?: FileContentPart[];
}
/**
 * zurg schema for the ClientToolResultItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clientToolResultItem: core.serialization.Schema<any, ClientToolResultItem> =
  core.serialization.object({
    toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
    result: core.serialization.string(),
    isError: core.serialization.property('is_error', core.serialization.boolean()),
    errorType: core.serialization.property(
      'error_type',
      core.serialization.lazy(() => clientToolResultItemErrorType).optional(),
    ),
    files: core.serialization.list(core.serialization.lazy(() => fileContentPart)).optional(),
  }) as unknown as core.serialization.Schema<any, ClientToolResultItem>;
export const clientToolResultItemResponse = clientToolResultItem;
export const clientToolResultItemRequest = clientToolResultItem;
