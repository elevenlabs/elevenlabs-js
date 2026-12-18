import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  committedTranscriptEntitiesEntitiesItemRequest,
  committedTranscriptEntitiesEntitiesItemResponse,
} from '../../api/types/CommittedTranscriptEntitiesEntitiesItem';

export const CommittedTranscriptEntitiesEntitiesItem: core.serialization.Schema<
  CommittedTranscriptEntitiesEntitiesItem.Raw,
  ElevenLabs.CommittedTranscriptEntitiesEntitiesItem
> = committedTranscriptEntitiesEntitiesItemResponse;

export declare namespace CommittedTranscriptEntitiesEntitiesItem {
  export interface Raw {
    text: string;
    entity_type: string;
    start_char: number;
    end_char: number;
  }
}
