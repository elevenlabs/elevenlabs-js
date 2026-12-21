import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createServiceQuoteRequestParamsSmbToolType } from '../../api/types/CreateServiceQuoteRequestParamsSmbToolType';

export const CreateServiceQuoteRequestParamsSmbToolType: core.serialization.Schema<
  CreateServiceQuoteRequestParamsSmbToolType.Raw,
  ElevenLabs.CreateServiceQuoteRequestParamsSmbToolType
> = createServiceQuoteRequestParamsSmbToolType;

export declare namespace CreateServiceQuoteRequestParamsSmbToolType {
  export type Raw = 'create_service_quote_request';
}
