import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translatePaymentIssueErrorMessageType } from '../../api/types/TranslatePaymentIssueErrorMessageType';

export const TranslatePaymentIssueErrorMessageType: core.serialization.Schema<
  TranslatePaymentIssueErrorMessageType.Raw,
  ElevenLabs.TranslatePaymentIssueErrorMessageType
> = translatePaymentIssueErrorMessageType;

export declare namespace TranslatePaymentIssueErrorMessageType {
  export type Raw = 'payment_issue';
}
