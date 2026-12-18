import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listTransferRulesParamsRequest,
  listTransferRulesParamsResponse,
} from '../../api/types/ListTransferRulesParams';
import type { ListTransferRulesParamsSmbToolType } from './ListTransferRulesParamsSmbToolType';

export const ListTransferRulesParams: core.serialization.Schema<
  ListTransferRulesParams.Raw,
  ElevenLabs.ListTransferRulesParams
> = listTransferRulesParamsResponse;

export declare namespace ListTransferRulesParams {
  export interface Raw {
    smb_tool_type?: ListTransferRulesParamsSmbToolType.Raw | null;
  }
}
