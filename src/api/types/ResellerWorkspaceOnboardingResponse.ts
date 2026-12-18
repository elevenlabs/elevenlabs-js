import * as core from '../../core';

export interface ResellerWorkspaceOnboardingResponse {
  onboardingCompletedAtUnix?: number;
  /** The receptionist onboarding created or promoted. */
  customerFacingAgentId: string;
}
/**
 * zurg schema for the ResellerWorkspaceOnboardingResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const resellerWorkspaceOnboardingResponse: core.serialization.Schema<
  any,
  ResellerWorkspaceOnboardingResponse
> = core.serialization.object({
  onboardingCompletedAtUnix: core.serialization.property(
    'onboarding_completed_at_unix',
    core.serialization.number().optional(),
  ),
  customerFacingAgentId: core.serialization.property(
    'customer_facing_agent_id',
    core.serialization.string(),
  ),
});
export const resellerWorkspaceOnboardingResponseResponse = resellerWorkspaceOnboardingResponse;
export const resellerWorkspaceOnboardingResponseRequest = resellerWorkspaceOnboardingResponse;
