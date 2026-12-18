import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateOrderParamsSmbToolType } from '../../api/types/UpdateOrderParamsSmbToolType';

export const UpdateOrderParamsSmbToolType: core.serialization.Schema<
  UpdateOrderParamsSmbToolType.Raw,
  ElevenLabs.UpdateOrderParamsSmbToolType
> = updateOrderParamsSmbToolType;

export declare namespace UpdateOrderParamsSmbToolType {
  export type Raw = 'update_order';
}
