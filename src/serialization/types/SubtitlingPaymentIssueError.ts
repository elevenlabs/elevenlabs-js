import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingPaymentIssueErrorRequest,
  subtitlingPaymentIssueErrorResponse,
} from '../../api/types/SubtitlingPaymentIssueError';
import type { SubtitlingPaymentIssueErrorMessageType } from './SubtitlingPaymentIssueErrorMessageType';

export const SubtitlingPaymentIssueError: core.serialization.Schema<
  SubtitlingPaymentIssueError.Raw,
  ElevenLabs.SubtitlingPaymentIssueError
> = subtitlingPaymentIssueErrorResponse as unknown as core.serialization.Schema<
  SubtitlingPaymentIssueError.Raw,
  ElevenLabs.SubtitlingPaymentIssueError
>;

export declare namespace SubtitlingPaymentIssueError {
  export interface Raw {
    message_type: SubtitlingPaymentIssueErrorMessageType.Raw;
    error: string;
  }
}
