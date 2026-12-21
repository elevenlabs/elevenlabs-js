import * as core from '../../core';
import { ClientToolResultType, clientToolResultType } from './ClientToolResultType';
import { ClientToolResultErrorType, clientToolResultErrorType } from './ClientToolResultErrorType';

export interface ClientToolResult {
  type?: ClientToolResultType;
  /** ID of the tool call this result corresponds to. */
  toolCallId: string;
  result: string;
  isError: boolean;
  /** Optional category for the failure reason. When set, `is_error` is treated as true. `user_rejected` is special-cased to mark the tool as not having been called. */
  errorType?: ClientToolResultErrorType;
}
/**
 * zurg schema for the ClientToolResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clientToolResult: core.serialization.Schema<any, ClientToolResult> =
  core.serialization.object({
    type: core.serialization.lazy(() => clientToolResultType).optional(),
    toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
    result: core.serialization.string(),
    isError: core.serialization.property('is_error', core.serialization.boolean()),
    errorType: core.serialization.property(
      'error_type',
      core.serialization.lazy(() => clientToolResultErrorType).optional(),
    ),
  });
export const clientToolResultResponse = clientToolResult;
export const clientToolResultRequest = clientToolResult;
