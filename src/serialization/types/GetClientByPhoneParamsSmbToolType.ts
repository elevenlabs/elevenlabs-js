import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getClientByPhoneParamsSmbToolType } from '../../api/types/GetClientByPhoneParamsSmbToolType';

export const GetClientByPhoneParamsSmbToolType: core.serialization.Schema<
  GetClientByPhoneParamsSmbToolType.Raw,
  ElevenLabs.GetClientByPhoneParamsSmbToolType
> = getClientByPhoneParamsSmbToolType;

export declare namespace GetClientByPhoneParamsSmbToolType {
  export type Raw = 'get_client_by_phone';
}
