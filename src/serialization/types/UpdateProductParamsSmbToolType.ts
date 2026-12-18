import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateProductParamsSmbToolType } from '../../api/types/UpdateProductParamsSmbToolType';

export const UpdateProductParamsSmbToolType: core.serialization.Schema<
  UpdateProductParamsSmbToolType.Raw,
  ElevenLabs.UpdateProductParamsSmbToolType
> = updateProductParamsSmbToolType;

export declare namespace UpdateProductParamsSmbToolType {
  export type Raw = 'update_product';
}
