import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteProductParamsSmbToolType } from '../../api/types/DeleteProductParamsSmbToolType';

export const DeleteProductParamsSmbToolType: core.serialization.Schema<
  DeleteProductParamsSmbToolType.Raw,
  ElevenLabs.DeleteProductParamsSmbToolType
> = deleteProductParamsSmbToolType;

export declare namespace DeleteProductParamsSmbToolType {
  export type Raw = 'delete_product';
}
