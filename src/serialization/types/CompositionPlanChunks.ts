import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { compositionPlanChunksItem } from '../../api/types/CompositionPlanChunksItem';
import type { CompositionPlanChunksItem } from './CompositionPlanChunksItem';

export const CompositionPlanChunks: core.serialization.Schema<
  CompositionPlanChunks.Raw,
  ElevenLabs.CompositionPlanChunks
> = core.serialization.list(core.serialization.lazy(() => compositionPlanChunksItem));

export declare namespace CompositionPlanChunks {
  export type Raw = CompositionPlanChunksItem.Raw[];
}
