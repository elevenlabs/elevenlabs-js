import * as core from '../../core';

export const CreateProductQuoteRequestParamsSmbToolType = {
  CreateProductQuoteRequest: 'create_product_quote_request',
} as const;

export type CreateProductQuoteRequestParamsSmbToolType =
  (typeof CreateProductQuoteRequestParamsSmbToolType)[keyof typeof CreateProductQuoteRequestParamsSmbToolType];

export const createProductQuoteRequestParamsSmbToolType: core.serialization.Schema<
  any,
  CreateProductQuoteRequestParamsSmbToolType
> = core.serialization.stringLiteral('create_product_quote_request');
