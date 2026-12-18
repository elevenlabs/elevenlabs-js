import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  replaceWorkspaceConfigRequestRequest,
  replaceWorkspaceConfigRequestResponse,
} from '../../../../../../../../api/resources/agents/resources/outboundCampaigns/resources/config/types/ReplaceWorkspaceConfigRequest';
import type { CampaignConfigInput } from '../../../../../../../types/CampaignConfigInput';

export const ReplaceWorkspaceConfigRequest: core.serialization.Schema<
  ReplaceWorkspaceConfigRequest.Raw,
  ElevenLabs.agents.outboundCampaigns.config.ReplaceWorkspaceConfigRequest
> = replaceWorkspaceConfigRequestResponse;

export declare namespace ReplaceWorkspaceConfigRequest {
  export interface Raw {
    expected_version?: number | null;
    config: CampaignConfigInput.Raw;
  }
}
