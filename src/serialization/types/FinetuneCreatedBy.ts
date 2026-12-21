import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { finetuneCreatedBy } from '../../api/types/FinetuneCreatedBy';

export const FinetuneCreatedBy: core.serialization.Schema<
  FinetuneCreatedBy.Raw,
  ElevenLabs.FinetuneCreatedBy
> = finetuneCreatedBy;

export declare namespace FinetuneCreatedBy {
  export type Raw = 'self' | 'workspace' | 'elevenlabs';
}
