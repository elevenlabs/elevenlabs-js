import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAgentRuleParamsRequest,
  createAgentRuleParamsResponse,
} from '../../api/types/CreateAgentRuleParams';
import type { CreateAgentRuleParamsSmbToolType } from './CreateAgentRuleParamsSmbToolType';

export const CreateAgentRuleParams: core.serialization.Schema<
  CreateAgentRuleParams.Raw,
  ElevenLabs.CreateAgentRuleParams
> = createAgentRuleParamsResponse;

export declare namespace CreateAgentRuleParams {
  export interface Raw {
    smb_tool_type?: CreateAgentRuleParamsSmbToolType.Raw | null;
  }
}
