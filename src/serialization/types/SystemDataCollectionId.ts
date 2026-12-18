import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { systemDataCollectionId } from '../../api/types/SystemDataCollectionId';

export const SystemDataCollectionId: core.serialization.Schema<
  SystemDataCollectionId.Raw,
  ElevenLabs.SystemDataCollectionId
> = systemDataCollectionId;

export declare namespace SystemDataCollectionId {
  export type Raw = '__system_data_collection_topic';
}
