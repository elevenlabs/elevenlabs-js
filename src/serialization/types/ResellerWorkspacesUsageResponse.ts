import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWorkspacesUsageResponseRequest,
  resellerWorkspacesUsageResponseResponse,
} from '../../api/types/ResellerWorkspacesUsageResponse';
import type { ResellerWorkspaceUsage } from './ResellerWorkspaceUsage';

export const ResellerWorkspacesUsageResponse: core.serialization.Schema<
  ResellerWorkspacesUsageResponse.Raw,
  ElevenLabs.ResellerWorkspacesUsageResponse
> = resellerWorkspacesUsageResponseResponse;

export declare namespace ResellerWorkspacesUsageResponse {
  export interface Raw {
    start_unix: number;
    end_unix: number;
    workspaces: ResellerWorkspaceUsage.Raw[];
    next_cursor?: string | null;
    has_more?: boolean | null;
  }
}
