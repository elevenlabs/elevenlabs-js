import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { attachedUserDataCollectionRefSource } from '../../api/types/AttachedUserDataCollectionRefSource';

export const AttachedUserDataCollectionRefSource: core.serialization.Schema<
  AttachedUserDataCollectionRefSource.Raw,
  ElevenLabs.AttachedUserDataCollectionRefSource
> = attachedUserDataCollectionRefSource;

export declare namespace AttachedUserDataCollectionRefSource {
  export type Raw = 'user';
}
