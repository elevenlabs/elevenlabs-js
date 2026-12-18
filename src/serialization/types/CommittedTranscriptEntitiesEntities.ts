import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { committedTranscriptEntitiesEntitiesItem } from '../../api/types/CommittedTranscriptEntitiesEntitiesItem';
import type { CommittedTranscriptEntitiesEntitiesItem } from './CommittedTranscriptEntitiesEntitiesItem';

export const CommittedTranscriptEntitiesEntities: core.serialization.Schema<
  CommittedTranscriptEntitiesEntities.Raw,
  ElevenLabs.CommittedTranscriptEntitiesEntities
> = core.serialization.list(core.serialization.lazy(() => committedTranscriptEntitiesEntitiesItem));

export declare namespace CommittedTranscriptEntitiesEntities {
  export type Raw = CommittedTranscriptEntitiesEntitiesItem.Raw[];
}
