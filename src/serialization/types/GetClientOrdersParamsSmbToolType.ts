import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getClientOrdersParamsSmbToolType } from '../../api/types/GetClientOrdersParamsSmbToolType';

export const GetClientOrdersParamsSmbToolType: core.serialization.Schema<
  GetClientOrdersParamsSmbToolType.Raw,
  ElevenLabs.GetClientOrdersParamsSmbToolType
> = getClientOrdersParamsSmbToolType;

export declare namespace GetClientOrdersParamsSmbToolType {
  export type Raw = 'get_client_orders';
}
