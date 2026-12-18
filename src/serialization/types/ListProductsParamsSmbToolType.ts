import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listProductsParamsSmbToolType } from '../../api/types/ListProductsParamsSmbToolType';

export const ListProductsParamsSmbToolType: core.serialization.Schema<
  ListProductsParamsSmbToolType.Raw,
  ElevenLabs.ListProductsParamsSmbToolType
> = listProductsParamsSmbToolType;

export declare namespace ListProductsParamsSmbToolType {
  export type Raw = 'list_products';
}
