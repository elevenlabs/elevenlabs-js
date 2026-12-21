import * as core from '../../core';

export const TranslatePaymentIssueErrorMessageType = {
  PaymentIssue: 'payment_issue',
} as const;

export type TranslatePaymentIssueErrorMessageType =
  (typeof TranslatePaymentIssueErrorMessageType)[keyof typeof TranslatePaymentIssueErrorMessageType];

export const translatePaymentIssueErrorMessageType: core.serialization.Schema<
  any,
  TranslatePaymentIssueErrorMessageType
> = core.serialization.stringLiteral('payment_issue');
