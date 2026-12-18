import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingPaymentIssueErrorMessageType } from '../../api/types/SubtitlingPaymentIssueErrorMessageType';

export const SubtitlingPaymentIssueErrorMessageType: core.serialization.Schema<
  SubtitlingPaymentIssueErrorMessageType.Raw,
  ElevenLabs.SubtitlingPaymentIssueErrorMessageType
> = subtitlingPaymentIssueErrorMessageType;

export declare namespace SubtitlingPaymentIssueErrorMessageType {
  export type Raw = 'payment_issue';
}
