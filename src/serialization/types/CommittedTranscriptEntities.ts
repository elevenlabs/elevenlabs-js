import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  committedTranscriptEntitiesRequest,
  committedTranscriptEntitiesResponse,
} from '../../api/types/CommittedTranscriptEntities';
import type { CommittedTranscriptEntitiesEntitiesItem } from './CommittedTranscriptEntitiesEntitiesItem';
import type { CommittedTranscriptEntitiesMessageType } from './CommittedTranscriptEntitiesMessageType';

export const CommittedTranscriptEntities: core.serialization.Schema<
  CommittedTranscriptEntities.Raw,
  ElevenLabs.CommittedTranscriptEntities
> = committedTranscriptEntitiesResponse;

export declare namespace CommittedTranscriptEntities {
  export interface Raw {
    message_type?: CommittedTranscriptEntitiesMessageType.Raw | null;
    channel_index?: number | null;
    text: string;
    entities?: CommittedTranscriptEntitiesEntitiesItem.Raw[] | null;
  }
}
