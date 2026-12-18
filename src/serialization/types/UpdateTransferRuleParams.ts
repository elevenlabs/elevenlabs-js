import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateTransferRuleParamsRequest,
  updateTransferRuleParamsResponse,
} from '../../api/types/UpdateTransferRuleParams';
import type { UpdateTransferRuleParamsSmbToolType } from './UpdateTransferRuleParamsSmbToolType';

export const UpdateTransferRuleParams: core.serialization.Schema<
  UpdateTransferRuleParams.Raw,
  ElevenLabs.UpdateTransferRuleParams
> = updateTransferRuleParamsResponse;

export declare namespace UpdateTransferRuleParams {
  export interface Raw {
    smb_tool_type?: UpdateTransferRuleParamsSmbToolType.Raw | null;
    post_dial_digits_enabled?: boolean | null;
  }
}
