import * as core from '../../../../../../../../core';

export const BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort = {
  Asc: 'asc',
  Desc: 'desc',
} as const;

export type BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort =
  (typeof BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort)[keyof typeof BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort];

export const bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort: core.serialization.Schema<
  any,
  BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort
> = core.serialization.enum_(['asc', 'desc']);
