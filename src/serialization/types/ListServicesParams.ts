import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listServicesParamsRequest,
  listServicesParamsResponse,
} from '../../api/types/ListServicesParams';
import type { ListServicesParamsSmbToolType } from './ListServicesParamsSmbToolType';

export const ListServicesParams: core.serialization.Schema<
  ListServicesParams.Raw,
  ElevenLabs.ListServicesParams
> = listServicesParamsResponse;

export declare namespace ListServicesParams {
  export interface Raw {
    list_kwargs?: Record<string, unknown> | null;
    smb_tool_type?: ListServicesParamsSmbToolType.Raw | null;
  }
}
