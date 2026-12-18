import * as core from '../../core';

export const SystemDataCollectionId = {
  SystemDataCollectionTopic: '__system_data_collection_topic',
} as const;

export type SystemDataCollectionId =
  (typeof SystemDataCollectionId)[keyof typeof SystemDataCollectionId];

export const systemDataCollectionId: core.serialization.Schema<any, SystemDataCollectionId> =
  core.serialization.stringLiteral('__system_data_collection_topic');
