import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  submitBusinessInfoParamsRequest,
  submitBusinessInfoParamsResponse,
} from '../../api/types/SubmitBusinessInfoParams';
import type { SubmitBusinessInfoParamsSmbToolType } from './SubmitBusinessInfoParamsSmbToolType';

export const SubmitBusinessInfoParams: core.serialization.Schema<
  SubmitBusinessInfoParams.Raw,
  ElevenLabs.SubmitBusinessInfoParams
> = submitBusinessInfoParamsResponse;

export declare namespace SubmitBusinessInfoParams {
  export interface Raw {
    smb_tool_type?: SubmitBusinessInfoParamsSmbToolType.Raw | null;
  }
}
