import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getOrderByConfirmationNumberParamsSmbToolType } from '../../api/types/GetOrderByConfirmationNumberParamsSmbToolType';

export const GetOrderByConfirmationNumberParamsSmbToolType: core.serialization.Schema<
  GetOrderByConfirmationNumberParamsSmbToolType.Raw,
  ElevenLabs.GetOrderByConfirmationNumberParamsSmbToolType
> = getOrderByConfirmationNumberParamsSmbToolType;

export declare namespace GetOrderByConfirmationNumberParamsSmbToolType {
  export type Raw = 'get_order_by_confirmation_number';
}
