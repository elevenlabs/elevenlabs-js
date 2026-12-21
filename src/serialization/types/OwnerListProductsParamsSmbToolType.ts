import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ownerListProductsParamsSmbToolType } from '../../api/types/OwnerListProductsParamsSmbToolType';

export const OwnerListProductsParamsSmbToolType: core.serialization.Schema<
  OwnerListProductsParamsSmbToolType.Raw,
  ElevenLabs.OwnerListProductsParamsSmbToolType
> = ownerListProductsParamsSmbToolType;

export declare namespace OwnerListProductsParamsSmbToolType {
  export type Raw = 'owner_list_products';
}
