import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createProductQuoteRequestParamsRequest,
  createProductQuoteRequestParamsResponse,
} from '../../api/types/CreateProductQuoteRequestParams';
import type { CreateProductQuoteRequestParamsSmbToolType } from './CreateProductQuoteRequestParamsSmbToolType';

export const CreateProductQuoteRequestParams: core.serialization.Schema<
  CreateProductQuoteRequestParams.Raw,
  ElevenLabs.CreateProductQuoteRequestParams
> = createProductQuoteRequestParamsResponse;

export declare namespace CreateProductQuoteRequestParams {
  export interface Raw {
    smb_tool_type?: CreateProductQuoteRequestParamsSmbToolType.Raw | null;
  }
}
