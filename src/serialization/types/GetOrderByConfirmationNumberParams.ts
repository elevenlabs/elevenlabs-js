import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getOrderByConfirmationNumberParamsRequest,
  getOrderByConfirmationNumberParamsResponse,
} from '../../api/types/GetOrderByConfirmationNumberParams';
import type { GetOrderByConfirmationNumberParamsSmbToolType } from './GetOrderByConfirmationNumberParamsSmbToolType';

export const GetOrderByConfirmationNumberParams: core.serialization.Schema<
  GetOrderByConfirmationNumberParams.Raw,
  ElevenLabs.GetOrderByConfirmationNumberParams
> = getOrderByConfirmationNumberParamsResponse;

export declare namespace GetOrderByConfirmationNumberParams {
  export interface Raw {
    smb_tool_type?: GetOrderByConfirmationNumberParamsSmbToolType.Raw | null;
  }
}
