import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteTransferRuleParamsRequest,
  deleteTransferRuleParamsResponse,
} from '../../api/types/DeleteTransferRuleParams';
import type { DeleteTransferRuleParamsSmbToolType } from './DeleteTransferRuleParamsSmbToolType';

export const DeleteTransferRuleParams: core.serialization.Schema<
  DeleteTransferRuleParams.Raw,
  ElevenLabs.DeleteTransferRuleParams
> = deleteTransferRuleParamsResponse;

export declare namespace DeleteTransferRuleParams {
  export interface Raw {
    smb_tool_type?: DeleteTransferRuleParamsSmbToolType.Raw | null;
  }
}
