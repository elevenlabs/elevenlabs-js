import * as core from '../../core';
import {
  SubtitlingUnacceptedTermsErrorMessageType,
  subtitlingUnacceptedTermsErrorMessageType,
} from './SubtitlingUnacceptedTermsErrorMessageType';

export interface SubtitlingUnacceptedTermsError {
  messageType: 'unaccepted_terms';
  error: string;
}
/**
 * zurg schema for the SubtitlingUnacceptedTermsError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingUnacceptedTermsError: core.serialization.Schema<
  any,
  SubtitlingUnacceptedTermsError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, SubtitlingUnacceptedTermsError>;
export const subtitlingUnacceptedTermsErrorResponse = subtitlingUnacceptedTermsError;
export const subtitlingUnacceptedTermsErrorRequest = subtitlingUnacceptedTermsError;
