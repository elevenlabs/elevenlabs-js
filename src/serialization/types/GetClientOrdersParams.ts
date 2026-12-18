import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getClientOrdersParamsRequest,
  getClientOrdersParamsResponse,
} from '../../api/types/GetClientOrdersParams';
import type { GetClientOrdersParamsSmbToolType } from './GetClientOrdersParamsSmbToolType';

export const GetClientOrdersParams: core.serialization.Schema<
  GetClientOrdersParams.Raw,
  ElevenLabs.GetClientOrdersParams
> = getClientOrdersParamsResponse;

export declare namespace GetClientOrdersParams {
  export interface Raw {
    smb_tool_type?: GetClientOrdersParamsSmbToolType.Raw | null;
    include_cancelled?: boolean | null;
  }
}
