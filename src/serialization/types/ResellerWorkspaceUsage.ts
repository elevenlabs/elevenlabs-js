import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWorkspaceUsageRequest,
  resellerWorkspaceUsageResponse,
} from '../../api/types/ResellerWorkspaceUsage';
import type { ResellerChannelUsage } from './ResellerChannelUsage';
import type { ResellerLlmTokenUsage } from './ResellerLlmTokenUsage';
import type { ResellerReceptionistUsage } from './ResellerReceptionistUsage';

export const ResellerWorkspaceUsage: core.serialization.Schema<
  ResellerWorkspaceUsage.Raw,
  ElevenLabs.ResellerWorkspaceUsage
> = resellerWorkspaceUsageResponse;

export declare namespace ResellerWorkspaceUsage {
  export interface Raw {
    channels: ResellerChannelUsage.Raw[];
    llm_tokens: ResellerLlmTokenUsage.Raw[];
    workspace_id: string;
    business_name: string;
    metadata?: Record<string, string> | null;
    phone_numbers: string[];
    receptionists: ResellerReceptionistUsage.Raw[];
  }
}
