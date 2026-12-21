import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  runAgentTestsRequestModelRequest,
  runAgentTestsRequestModelResponse,
} from '../../../../api/resources/agents/types/RunAgentTestsRequestModel';
import type { AdhocAgentConfigOverrideForTestRequestModel } from '../../../types/AdhocAgentConfigOverrideForTestRequestModel';
import type { SingleTestRunRequestModel } from '../../../types/SingleTestRunRequestModel';

export const RunAgentTestsRequestModel: core.serialization.Schema<
  RunAgentTestsRequestModel.Raw,
  ElevenLabs.agents.RunAgentTestsRequestModel
> = runAgentTestsRequestModelResponse;

export declare namespace RunAgentTestsRequestModel {
  export interface Raw {
    name?: string | null;
    tests: SingleTestRunRequestModel.Raw[];
    agent_config_override?: AdhocAgentConfigOverrideForTestRequestModel.Raw | null;
    branch_id?: string | null;
    repeat_count?: number | null;
  }
}
