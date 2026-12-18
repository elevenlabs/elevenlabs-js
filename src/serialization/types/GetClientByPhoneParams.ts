import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getClientByPhoneParamsRequest,
  getClientByPhoneParamsResponse,
} from '../../api/types/GetClientByPhoneParams';
import type { GetClientByPhoneParamsSmbToolType } from './GetClientByPhoneParamsSmbToolType';

export const GetClientByPhoneParams: core.serialization.Schema<
  GetClientByPhoneParams.Raw,
  ElevenLabs.GetClientByPhoneParams
> = getClientByPhoneParamsResponse;

export declare namespace GetClientByPhoneParams {
  export interface Raw {
    smb_tool_type?: GetClientByPhoneParamsSmbToolType.Raw | null;
  }
}
