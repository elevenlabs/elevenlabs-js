import * as core from '../../core';
import {
  TranslateUnacceptedTermsErrorMessageType,
  translateUnacceptedTermsErrorMessageType,
} from './TranslateUnacceptedTermsErrorMessageType';

export interface TranslateUnacceptedTermsError {
  messageType: 'unaccepted_terms';
  error: string;
}
/**
 * zurg schema for the TranslateUnacceptedTermsError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateUnacceptedTermsError: core.serialization.Schema<
  any,
  TranslateUnacceptedTermsError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, TranslateUnacceptedTermsError>;
export const translateUnacceptedTermsErrorResponse = translateUnacceptedTermsError;
export const translateUnacceptedTermsErrorRequest = translateUnacceptedTermsError;
