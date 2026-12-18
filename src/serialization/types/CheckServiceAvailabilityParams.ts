import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  checkServiceAvailabilityParamsRequest,
  checkServiceAvailabilityParamsResponse,
} from '../../api/types/CheckServiceAvailabilityParams';
import type { CheckServiceAvailabilityParamsSmbToolType } from './CheckServiceAvailabilityParamsSmbToolType';

export const CheckServiceAvailabilityParams: core.serialization.Schema<
  CheckServiceAvailabilityParams.Raw,
  ElevenLabs.CheckServiceAvailabilityParams
> = checkServiceAvailabilityParamsResponse;

export declare namespace CheckServiceAvailabilityParams {
  export interface Raw {
    smb_tool_type?: CheckServiceAvailabilityParamsSmbToolType.Raw | null;
  }
}
