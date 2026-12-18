import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWorkspacesResponseRequest,
  resellerWorkspacesResponseResponse,
} from '../../api/types/ResellerWorkspacesResponse';
import type { ResellerWorkspaceSummary } from './ResellerWorkspaceSummary';

export const ResellerWorkspacesResponse: core.serialization.Schema<
  ResellerWorkspacesResponse.Raw,
  ElevenLabs.ResellerWorkspacesResponse
> = resellerWorkspacesResponseResponse;

export declare namespace ResellerWorkspacesResponse {
  export interface Raw {
    workspaces: ResellerWorkspaceSummary.Raw[];
    total: number;
    next_cursor?: string | null;
    has_more?: boolean | null;
  }
}
