import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workspaceConfigResponseRequest,
  workspaceConfigResponseResponse,
} from '../../api/types/WorkspaceConfigResponse';
import type { CampaignConfigOutput } from './CampaignConfigOutput';

export const WorkspaceConfigResponse: core.serialization.Schema<
  WorkspaceConfigResponse.Raw,
  ElevenLabs.WorkspaceConfigResponse
> = workspaceConfigResponseResponse;

export declare namespace WorkspaceConfigResponse {
  export interface Raw {
    version: number;
    config: CampaignConfigOutput.Raw;
  }
}
