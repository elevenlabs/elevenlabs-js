import * as core from '../../core';

export type WorkspaceAnalyticsQueryResponseModelRowsItemItem =
  | string
  | number
  | number
  | boolean
  | Date;

export const workspaceAnalyticsQueryResponseModelRowsItemItem: core.serialization.Schema<
  any,
  WorkspaceAnalyticsQueryResponseModelRowsItemItem
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.number(),
  core.serialization.number(),
  core.serialization.boolean(),
  core.serialization.date(),
]);
export const workspaceAnalyticsQueryResponseModelRowsItemItemResponse =
  workspaceAnalyticsQueryResponseModelRowsItemItem;
export const workspaceAnalyticsQueryResponseModelRowsItemItemRequest =
  workspaceAnalyticsQueryResponseModelRowsItemItem;
