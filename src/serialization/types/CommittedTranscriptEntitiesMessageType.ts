import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { committedTranscriptEntitiesMessageType } from '../../api/types/CommittedTranscriptEntitiesMessageType';

export const CommittedTranscriptEntitiesMessageType: core.serialization.Schema<
  CommittedTranscriptEntitiesMessageType.Raw,
  ElevenLabs.CommittedTranscriptEntitiesMessageType
> = committedTranscriptEntitiesMessageType;

export declare namespace CommittedTranscriptEntitiesMessageType {
  export type Raw = 'committed_transcript_entities';
}
