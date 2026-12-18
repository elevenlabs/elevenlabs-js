import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createProductParamsSmbToolType } from '../../api/types/CreateProductParamsSmbToolType';

export const CreateProductParamsSmbToolType: core.serialization.Schema<
  CreateProductParamsSmbToolType.Raw,
  ElevenLabs.CreateProductParamsSmbToolType
> = createProductParamsSmbToolType;

export declare namespace CreateProductParamsSmbToolType {
  export type Raw = 'create_product';
}
