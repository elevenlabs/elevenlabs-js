import * as core from '../../core';
import {
  ScribeUnacceptedTermsErrorMessageType,
  scribeUnacceptedTermsErrorMessageType,
} from './ScribeUnacceptedTermsErrorMessageType';

export interface ScribeUnacceptedTermsError {
  messageType: ScribeUnacceptedTermsErrorMessageType;
  error: string;
  /** Zero-based audio channel index, present on multichannel sessions. */
  channelIndex?: number;
}
/**
 * zurg schema for the ScribeUnacceptedTermsError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scribeUnacceptedTermsError: core.serialization.Schema<
  any,
  ScribeUnacceptedTermsError
> = core.serialization.object({
  messageType: core.serialization.property(
    'message_type',
    core.serialization.lazy(() => scribeUnacceptedTermsErrorMessageType),
  ),
  error: core.serialization.string(),
  channelIndex: core.serialization.property(
    'channel_index',
    core.serialization.number().optional(),
  ),
});
export const scribeUnacceptedTermsErrorResponse = scribeUnacceptedTermsError;
export const scribeUnacceptedTermsErrorRequest = scribeUnacceptedTermsError;
