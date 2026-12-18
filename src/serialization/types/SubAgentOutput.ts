import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subAgentOutputRequest, subAgentOutputResponse } from '../../api/types/SubAgentOutput';
import type { ObjectJsonSchemaPropertyOutput } from './ObjectJsonSchemaPropertyOutput';
import type { SubAgentOutputExecutionMode } from './SubAgentOutputExecutionMode';

export const SubAgentOutput: core.serialization.Schema<
  SubAgentOutput.Raw,
  ElevenLabs.SubAgentOutput
> = subAgentOutputResponse;

export declare namespace SubAgentOutput {
  export interface Raw {
    execution_mode?: SubAgentOutputExecutionMode.Raw | null;
    timeout_secs?: number | null;
    agent_id: string;
    branch_id?: string | null;
    description: string;
    parameters?: ObjectJsonSchemaPropertyOutput.Raw | null;
  }
}
