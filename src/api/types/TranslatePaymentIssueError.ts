import * as core from '../../core';
import {
  TranslatePaymentIssueErrorMessageType,
  translatePaymentIssueErrorMessageType,
} from './TranslatePaymentIssueErrorMessageType';

export interface TranslatePaymentIssueError {
  messageType: 'payment_issue';
  error: string;
}
/**
 * zurg schema for the TranslatePaymentIssueError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translatePaymentIssueError: core.serialization.Schema<
  any,
  TranslatePaymentIssueError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, TranslatePaymentIssueError>;
export const translatePaymentIssueErrorResponse = translatePaymentIssueError;
export const translatePaymentIssueErrorRequest = translatePaymentIssueError;
