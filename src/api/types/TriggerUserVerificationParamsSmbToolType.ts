import * as core from '../../core';

export const TriggerUserVerificationParamsSmbToolType = {
  TriggerUserVerification: 'trigger_user_verification',
} as const;

export type TriggerUserVerificationParamsSmbToolType =
  (typeof TriggerUserVerificationParamsSmbToolType)[keyof typeof TriggerUserVerificationParamsSmbToolType];

export const triggerUserVerificationParamsSmbToolType: core.serialization.Schema<
  any,
  TriggerUserVerificationParamsSmbToolType
> = core.serialization.stringLiteral('trigger_user_verification');
