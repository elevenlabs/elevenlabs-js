import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  committedTranscriptWithTimestampsRequest,
  committedTranscriptWithTimestampsResponse,
} from '../../api/types/CommittedTranscriptWithTimestamps';
import type { CommittedTranscriptWithTimestampsMessageType } from './CommittedTranscriptWithTimestampsMessageType';
import type { CommittedTranscriptWithTimestampsWordsItem } from './CommittedTranscriptWithTimestampsWordsItem';

export const CommittedTranscriptWithTimestamps: core.serialization.Schema<
  CommittedTranscriptWithTimestamps.Raw,
  ElevenLabs.CommittedTranscriptWithTimestamps
> = committedTranscriptWithTimestampsResponse;

export declare namespace CommittedTranscriptWithTimestamps {
  export interface Raw {
    message_type?: CommittedTranscriptWithTimestampsMessageType.Raw | null;
    channel_index?: number | null;
    text: string;
    language_code?: string | null;
    words?: CommittedTranscriptWithTimestampsWordsItem.Raw[] | null;
  }
}
