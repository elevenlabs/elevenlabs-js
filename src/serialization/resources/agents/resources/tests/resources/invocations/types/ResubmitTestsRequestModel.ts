import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  resubmitTestsRequestModelRequest,
  resubmitTestsRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/tests/resources/invocations/types/ResubmitTestsRequestModel';
import type { AdhocAgentConfigOverrideForTestRequestModel } from '../../../../../../../types/AdhocAgentConfigOverrideForTestRequestModel';

export const ResubmitTestsRequestModel: core.serialization.Schema<
  ResubmitTestsRequestModel.Raw,
  ElevenLabs.agents.tests.invocations.ResubmitTestsRequestModel
> = resubmitTestsRequestModelResponse;

export declare namespace ResubmitTestsRequestModel {
  export interface Raw {
    test_run_ids: string[];
    agent_config_override?: AdhocAgentConfigOverrideForTestRequestModel.Raw | null;
    agent_id: string;
    branch_id?: string | null;
  }
}
