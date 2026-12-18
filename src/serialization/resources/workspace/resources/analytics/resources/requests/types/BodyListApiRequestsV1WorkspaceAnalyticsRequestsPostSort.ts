import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import { bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort } from '../../../../../../../../api/resources/workspace/resources/analytics/resources/requests/types/BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort';

export const BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort: core.serialization.Schema<
  BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort.Raw,
  ElevenLabs.workspace.analytics.requests.BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort
> = bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort;

export declare namespace BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort {
  export type Raw = 'asc' | 'desc';
}
