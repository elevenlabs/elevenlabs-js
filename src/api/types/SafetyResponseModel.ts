import * as core from '../../core';

export interface SafetyResponseModel {
  isBlockedIvc?: boolean;
  isBlockedNonIvc?: boolean;
  ignoreSafetyEvaluation?: boolean;
}
/**
 * zurg schema for the SafetyResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const safetyResponseModel: core.serialization.Schema<any, SafetyResponseModel> =
  core.serialization.object({
    isBlockedIvc: core.serialization.property(
      'is_blocked_ivc',
      core.serialization.boolean().optional(),
    ),
    isBlockedNonIvc: core.serialization.property(
      'is_blocked_non_ivc',
      core.serialization.boolean().optional(),
    ),
    ignoreSafetyEvaluation: core.serialization.property(
      'ignore_safety_evaluation',
      core.serialization.boolean().optional(),
    ),
  });
export const safetyResponseModelResponse = safetyResponseModel;
export const safetyResponseModelRequest = safetyResponseModel;
