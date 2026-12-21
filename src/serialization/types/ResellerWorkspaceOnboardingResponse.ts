import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resellerWorkspaceOnboardingResponseRequest,
  resellerWorkspaceOnboardingResponseResponse,
} from '../../api/types/ResellerWorkspaceOnboardingResponse';

export const ResellerWorkspaceOnboardingResponse: core.serialization.Schema<
  ResellerWorkspaceOnboardingResponse.Raw,
  ElevenLabs.ResellerWorkspaceOnboardingResponse
> = resellerWorkspaceOnboardingResponseResponse;

export declare namespace ResellerWorkspaceOnboardingResponse {
  export interface Raw {
    onboarding_completed_at_unix: number | null;
    customer_facing_agent_id: string;
  }
}
