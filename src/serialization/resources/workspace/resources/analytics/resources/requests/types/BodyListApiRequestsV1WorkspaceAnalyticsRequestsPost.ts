import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostRequest,
  bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse,
} from '../../../../../../../../api/resources/workspace/resources/analytics/resources/requests/types/BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost';
import type { ColumnFilter } from '../../../../../../../types/ColumnFilter';
import type { BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort } from './BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort';

export const BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost: core.serialization.Schema<
  BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost.Raw,
  ElevenLabs.workspace.analytics.requests.BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost
> = bodyListApiRequestsV1WorkspaceAnalyticsRequestsPostResponse;

export declare namespace BodyListApiRequestsV1WorkspaceAnalyticsRequestsPost {
  export interface Raw {
    start_time?: number | null;
    end_time?: number | null;
    limit?: number | null;
    sort?: BodyListApiRequestsV1WorkspaceAnalyticsRequestsPostSort.Raw | null;
    filters?: ColumnFilter.Raw[] | null;
    search?: string | null;
  }
}
