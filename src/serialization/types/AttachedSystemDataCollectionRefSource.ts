import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { attachedSystemDataCollectionRefSource } from '../../api/types/AttachedSystemDataCollectionRefSource';

export const AttachedSystemDataCollectionRefSource: core.serialization.Schema<
  AttachedSystemDataCollectionRefSource.Raw,
  ElevenLabs.AttachedSystemDataCollectionRefSource
> = attachedSystemDataCollectionRefSource;

export declare namespace AttachedSystemDataCollectionRefSource {
  export type Raw = 'system';
}
