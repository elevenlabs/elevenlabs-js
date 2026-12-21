import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subAgentInputRequest, subAgentInputResponse } from '../../api/types/SubAgentInput';
import type { ObjectJsonSchemaPropertyInput } from './ObjectJsonSchemaPropertyInput';
import type { SubAgentInputExecutionMode } from './SubAgentInputExecutionMode';

export const SubAgentInput: core.serialization.Schema<SubAgentInput.Raw, ElevenLabs.SubAgentInput> =
  subAgentInputResponse;

export declare namespace SubAgentInput {
  export interface Raw {
    execution_mode?: SubAgentInputExecutionMode.Raw | null;
    timeout_secs?: number | null;
    agent_id: string;
    branch_id?: string | null;
    description: string;
    parameters?: ObjectJsonSchemaPropertyInput.Raw | null;
  }
}
