import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  attachedUserDataCollectionRefRequest,
  attachedUserDataCollectionRefResponse,
} from '../../api/types/AttachedUserDataCollectionRef';
import type { AnalysisScope } from './AnalysisScope';
import type { AttachedUserDataCollectionRefSource } from './AttachedUserDataCollectionRefSource';

export const AttachedUserDataCollectionRef: core.serialization.Schema<
  AttachedUserDataCollectionRef.Raw,
  ElevenLabs.AttachedUserDataCollectionRef
> = attachedUserDataCollectionRefResponse as unknown as core.serialization.Schema<
  AttachedUserDataCollectionRef.Raw,
  ElevenLabs.AttachedUserDataCollectionRef
>;

export declare namespace AttachedUserDataCollectionRef {
  export interface Raw {
    source: AttachedUserDataCollectionRefSource.Raw;
    analysis_item_id: string;
    version_id?: string | null;
    scope?: AnalysisScope.Raw | null;
  }
}
