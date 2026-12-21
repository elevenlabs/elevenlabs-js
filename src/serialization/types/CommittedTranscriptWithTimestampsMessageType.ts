import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { committedTranscriptWithTimestampsMessageType } from '../../api/types/CommittedTranscriptWithTimestampsMessageType';

export const CommittedTranscriptWithTimestampsMessageType: core.serialization.Schema<
  CommittedTranscriptWithTimestampsMessageType.Raw,
  ElevenLabs.CommittedTranscriptWithTimestampsMessageType
> = committedTranscriptWithTimestampsMessageType;

export declare namespace CommittedTranscriptWithTimestampsMessageType {
  export type Raw = 'committed_transcript_with_timestamps';
}
