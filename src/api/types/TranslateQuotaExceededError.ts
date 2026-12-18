import * as core from '../../core';
import {
  TranslateQuotaExceededErrorMessageType,
  translateQuotaExceededErrorMessageType,
} from './TranslateQuotaExceededErrorMessageType';

export interface TranslateQuotaExceededError {
  messageType: 'quota_exceeded';
  error: string;
}
/**
 * zurg schema for the TranslateQuotaExceededError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translateQuotaExceededError: core.serialization.Schema<
  any,
  TranslateQuotaExceededError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, TranslateQuotaExceededError>;
export const translateQuotaExceededErrorResponse = translateQuotaExceededError;
export const translateQuotaExceededErrorRequest = translateQuotaExceededError;
