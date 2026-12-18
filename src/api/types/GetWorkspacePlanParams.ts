import * as core from '../../core';
import {
  GetWorkspacePlanParamsSmbToolType,
  getWorkspacePlanParamsSmbToolType,
} from './GetWorkspacePlanParamsSmbToolType';

/**
 * Read the workspace's current Reception plan and its hard limits.

Call this before answering any plan, pricing, trial, or limit question so
the assistant stops guessing (e.g. telling a paying owner they're on the
trial, or hallucinating concurrent-call / receptionist / voice-cloning
caps). The tool exposes only the shape of the plan — a display name;
whether it's trial / paid / untiered; the entitlement caps (max
receptionists, phone numbers, active locations, team members, concurrent
calls, voice-cloning quota) alongside the current counts; and whether
there's a payment issue. It deliberately does NOT return list prices or
dollar amounts, nor the trial / renewal end date: pricing and renewal
dates are a product decision and live in the Settings > Billing plan
picker.
 */
export interface GetWorkspacePlanParams {
  smbToolType?: GetWorkspacePlanParamsSmbToolType;
}
/**
 * zurg schema for the GetWorkspacePlanParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getWorkspacePlanParams: core.serialization.Schema<any, GetWorkspacePlanParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => getWorkspacePlanParamsSmbToolType).optional(),
    ),
  });
export const getWorkspacePlanParamsResponse = getWorkspacePlanParams;
export const getWorkspacePlanParamsRequest = getWorkspacePlanParams;
