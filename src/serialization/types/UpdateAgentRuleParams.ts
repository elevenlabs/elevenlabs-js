import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateAgentRuleParamsRequest,
  updateAgentRuleParamsResponse,
} from '../../api/types/UpdateAgentRuleParams';
import type { UpdateAgentRuleParamsSmbToolType } from './UpdateAgentRuleParamsSmbToolType';

export const UpdateAgentRuleParams: core.serialization.Schema<
  UpdateAgentRuleParams.Raw,
  ElevenLabs.UpdateAgentRuleParams
> = updateAgentRuleParamsResponse;

export declare namespace UpdateAgentRuleParams {
  export interface Raw {
    smb_tool_type?: UpdateAgentRuleParamsSmbToolType.Raw | null;
  }
}
