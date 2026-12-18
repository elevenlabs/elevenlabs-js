import * as core from '../../core';
import {
  MediaGenerationFailedResponseStatus,
  mediaGenerationFailedResponseStatus,
} from './MediaGenerationFailedResponseStatus';
import {
  MediaGenerationFailedResponseFailureReason,
  mediaGenerationFailedResponseFailureReason,
} from './MediaGenerationFailedResponseFailureReason';

/**
 * A failed media generation and why it failed.
 */
export interface MediaGenerationFailedResponse {
  /** The unique identifier of the generation. */
  id: string;
  /** The lifecycle status of the generation. */
  status: 'failed';
  /** The category of failure. */
  failureReason: MediaGenerationFailedResponseFailureReason;
  /** A human-readable description of the failure. Failed generations are not charged. */
  errorMessage: string;
}
/**
 * zurg schema for the MediaGenerationFailedResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mediaGenerationFailedResponse: core.serialization.Schema<
  any,
  MediaGenerationFailedResponse
> = core.serialization.object({
  id: core.serialization.string(),
  failureReason: core.serialization.property(
    'failure_reason',
    core.serialization.lazy(() => mediaGenerationFailedResponseFailureReason),
  ),
  errorMessage: core.serialization.property('error_message', core.serialization.string()),
}) as unknown as core.serialization.Schema<any, MediaGenerationFailedResponse>;
export const mediaGenerationFailedResponseResponse = mediaGenerationFailedResponse;
export const mediaGenerationFailedResponseRequest = mediaGenerationFailedResponse;
