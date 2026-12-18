import * as core from '../../core';

export const CheckServiceAvailabilityParamsSmbToolType = {
  CheckServiceAvailability: 'check_service_availability',
} as const;

export type CheckServiceAvailabilityParamsSmbToolType =
  (typeof CheckServiceAvailabilityParamsSmbToolType)[keyof typeof CheckServiceAvailabilityParamsSmbToolType];

export const checkServiceAvailabilityParamsSmbToolType: core.serialization.Schema<
  any,
  CheckServiceAvailabilityParamsSmbToolType
> = core.serialization.stringLiteral('check_service_availability');
