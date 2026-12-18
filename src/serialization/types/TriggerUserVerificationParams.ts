import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  triggerUserVerificationParamsRequest,
  triggerUserVerificationParamsResponse,
} from '../../api/types/TriggerUserVerificationParams';
import type { TriggerUserVerificationParamsSmbToolType } from './TriggerUserVerificationParamsSmbToolType';

export const TriggerUserVerificationParams: core.serialization.Schema<
  TriggerUserVerificationParams.Raw,
  ElevenLabs.TriggerUserVerificationParams
> = triggerUserVerificationParamsResponse;

export declare namespace TriggerUserVerificationParams {
  export interface Raw {
    smb_tool_type?: TriggerUserVerificationParamsSmbToolType.Raw | null;
  }
}
