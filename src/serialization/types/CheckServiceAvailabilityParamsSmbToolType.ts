import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { checkServiceAvailabilityParamsSmbToolType } from '../../api/types/CheckServiceAvailabilityParamsSmbToolType';

export const CheckServiceAvailabilityParamsSmbToolType: core.serialization.Schema<
  CheckServiceAvailabilityParamsSmbToolType.Raw,
  ElevenLabs.CheckServiceAvailabilityParamsSmbToolType
> = checkServiceAvailabilityParamsSmbToolType;

export declare namespace CheckServiceAvailabilityParamsSmbToolType {
  export type Raw = 'check_service_availability';
}
