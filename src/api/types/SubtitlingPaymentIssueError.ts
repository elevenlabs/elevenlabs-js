import * as core from '../../core';
import {
  SubtitlingPaymentIssueErrorMessageType,
  subtitlingPaymentIssueErrorMessageType,
} from './SubtitlingPaymentIssueErrorMessageType';

export interface SubtitlingPaymentIssueError {
  messageType: 'payment_issue';
  error: string;
}
/**
 * zurg schema for the SubtitlingPaymentIssueError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingPaymentIssueError: core.serialization.Schema<
  any,
  SubtitlingPaymentIssueError
> = core.serialization.object({
  error: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, SubtitlingPaymentIssueError>;
export const subtitlingPaymentIssueErrorResponse = subtitlingPaymentIssueError;
export const subtitlingPaymentIssueErrorRequest = subtitlingPaymentIssueError;
