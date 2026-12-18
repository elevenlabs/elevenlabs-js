import * as core from '../../core';
import { BatchCallResponse, batchCallResponse } from './BatchCallResponse';

export interface WorkspaceBatchCallsResponse {
  batchCalls: BatchCallResponse[];
  /** The next document, used to paginate through the batch calls */
  nextDoc?: string;
  /** Whether there are more batch calls to paginate through */
  hasMore?: boolean;
}
/**
 * zurg schema for the WorkspaceBatchCallsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceBatchCallsResponse: core.serialization.Schema<
  any,
  WorkspaceBatchCallsResponse
> = core.serialization.object({
  batchCalls: core.serialization.property(
    'batch_calls',
    core.serialization.list(core.serialization.lazy(() => batchCallResponse)),
  ),
  nextDoc: core.serialization.property('next_doc', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
});
export const workspaceBatchCallsResponseResponse = workspaceBatchCallsResponse;
export const workspaceBatchCallsResponseRequest = workspaceBatchCallsResponse;
