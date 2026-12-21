import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteAgentRuleParamsRequest,
  deleteAgentRuleParamsResponse,
} from '../../api/types/DeleteAgentRuleParams';
import type { DeleteAgentRuleParamsSmbToolType } from './DeleteAgentRuleParamsSmbToolType';

export const DeleteAgentRuleParams: core.serialization.Schema<
  DeleteAgentRuleParams.Raw,
  ElevenLabs.DeleteAgentRuleParams
> = deleteAgentRuleParamsResponse;

export declare namespace DeleteAgentRuleParams {
  export interface Raw {
    smb_tool_type?: DeleteAgentRuleParamsSmbToolType.Raw | null;
  }
}
