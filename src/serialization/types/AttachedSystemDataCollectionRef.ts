import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  attachedSystemDataCollectionRefRequest,
  attachedSystemDataCollectionRefResponse,
} from '../../api/types/AttachedSystemDataCollectionRef';
import type { AnalysisScope } from './AnalysisScope';
import type { AttachedSystemDataCollectionRefSource } from './AttachedSystemDataCollectionRefSource';
import type { SystemDataCollectionId } from './SystemDataCollectionId';

export const AttachedSystemDataCollectionRef: core.serialization.Schema<
  AttachedSystemDataCollectionRef.Raw,
  ElevenLabs.AttachedSystemDataCollectionRef
> = attachedSystemDataCollectionRefResponse as unknown as core.serialization.Schema<
  AttachedSystemDataCollectionRef.Raw,
  ElevenLabs.AttachedSystemDataCollectionRef
>;

export declare namespace AttachedSystemDataCollectionRef {
  export interface Raw {
    source: AttachedSystemDataCollectionRefSource.Raw;
    analysis_item_id: SystemDataCollectionId.Raw;
    scope?: AnalysisScope.Raw | null;
  }
}
