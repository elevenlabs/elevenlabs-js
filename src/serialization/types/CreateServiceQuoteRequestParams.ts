import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createServiceQuoteRequestParamsRequest,
  createServiceQuoteRequestParamsResponse,
} from '../../api/types/CreateServiceQuoteRequestParams';
import type { CreateServiceQuoteRequestParamsSmbToolType } from './CreateServiceQuoteRequestParamsSmbToolType';

export const CreateServiceQuoteRequestParams: core.serialization.Schema<
  CreateServiceQuoteRequestParams.Raw,
  ElevenLabs.CreateServiceQuoteRequestParams
> = createServiceQuoteRequestParamsResponse;

export declare namespace CreateServiceQuoteRequestParams {
  export interface Raw {
    smb_tool_type?: CreateServiceQuoteRequestParamsSmbToolType.Raw | null;
  }
}
