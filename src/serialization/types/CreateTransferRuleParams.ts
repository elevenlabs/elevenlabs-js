import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createTransferRuleParamsRequest,
  createTransferRuleParamsResponse,
} from '../../api/types/CreateTransferRuleParams';
import type { CreateTransferRuleParamsSmbToolType } from './CreateTransferRuleParamsSmbToolType';

export const CreateTransferRuleParams: core.serialization.Schema<
  CreateTransferRuleParams.Raw,
  ElevenLabs.CreateTransferRuleParams
> = createTransferRuleParamsResponse;

export declare namespace CreateTransferRuleParams {
  export interface Raw {
    smb_tool_type?: CreateTransferRuleParamsSmbToolType.Raw | null;
    post_dial_digits_enabled?: boolean | null;
  }
}
