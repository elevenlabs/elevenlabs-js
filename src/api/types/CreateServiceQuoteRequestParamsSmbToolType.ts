import * as core from '../../core';

export const CreateServiceQuoteRequestParamsSmbToolType = {
  CreateServiceQuoteRequest: 'create_service_quote_request',
} as const;

export type CreateServiceQuoteRequestParamsSmbToolType =
  (typeof CreateServiceQuoteRequestParamsSmbToolType)[keyof typeof CreateServiceQuoteRequestParamsSmbToolType];

export const createServiceQuoteRequestParamsSmbToolType: core.serialization.Schema<
  any,
  CreateServiceQuoteRequestParamsSmbToolType
> = core.serialization.stringLiteral('create_service_quote_request');
