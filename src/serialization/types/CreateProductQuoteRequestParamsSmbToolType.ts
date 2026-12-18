import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createProductQuoteRequestParamsSmbToolType } from '../../api/types/CreateProductQuoteRequestParamsSmbToolType';

export const CreateProductQuoteRequestParamsSmbToolType: core.serialization.Schema<
  CreateProductQuoteRequestParamsSmbToolType.Raw,
  ElevenLabs.CreateProductQuoteRequestParamsSmbToolType
> = createProductQuoteRequestParamsSmbToolType;

export declare namespace CreateProductQuoteRequestParamsSmbToolType {
  export type Raw = 'create_product_quote_request';
}
