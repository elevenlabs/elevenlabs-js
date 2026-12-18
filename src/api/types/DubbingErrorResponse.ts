import * as core from '../../core';

export interface DubbingErrorResponse {
  /** Stable identifier for the failure, safe to branch on. New codes are added over time, so we recommend treating an unrecognized value as `internal_error`. */
  code: string;
  /** Human-readable description of the failure, for display. The wording may change at any time, so we recommend branching on `code` instead. */
  message: string;
  /** Whether resubmitting the same input could succeed. A value of false means the failure describes the input or the account, so an identical retry will fail the same way. */
  retryable: boolean;
}
/**
 * zurg schema for the DubbingErrorResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingErrorResponse: core.serialization.Schema<any, DubbingErrorResponse> =
  core.serialization.object({
    code: core.serialization.string(),
    message: core.serialization.string(),
    retryable: core.serialization.boolean(),
  });
export const dubbingErrorResponseResponse = dubbingErrorResponse;
export const dubbingErrorResponseRequest = dubbingErrorResponse;
