import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translatePaymentIssueErrorRequest,
  translatePaymentIssueErrorResponse,
} from '../../api/types/TranslatePaymentIssueError';
import type { TranslatePaymentIssueErrorMessageType } from './TranslatePaymentIssueErrorMessageType';

export const TranslatePaymentIssueError: core.serialization.Schema<
  TranslatePaymentIssueError.Raw,
  ElevenLabs.TranslatePaymentIssueError
> = translatePaymentIssueErrorResponse as unknown as core.serialization.Schema<
  TranslatePaymentIssueError.Raw,
  ElevenLabs.TranslatePaymentIssueError
>;

export declare namespace TranslatePaymentIssueError {
  export interface Raw {
    message_type: TranslatePaymentIssueErrorMessageType.Raw;
    error: string;
  }
}
