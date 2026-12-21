import * as core from '../../core';

export const SubtitlingPaymentIssueErrorMessageType = {
  PaymentIssue: 'payment_issue',
} as const;

export type SubtitlingPaymentIssueErrorMessageType =
  (typeof SubtitlingPaymentIssueErrorMessageType)[keyof typeof SubtitlingPaymentIssueErrorMessageType];

export const subtitlingPaymentIssueErrorMessageType: core.serialization.Schema<
  any,
  SubtitlingPaymentIssueErrorMessageType
> = core.serialization.stringLiteral('payment_issue');
