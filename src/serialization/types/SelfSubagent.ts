import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { selfSubagentRequest, selfSubagentResponse } from '../../api/types/SelfSubagent';
import type { SelfSubagentExecutionMode } from './SelfSubagentExecutionMode';

export const SelfSubagent: core.serialization.Schema<SelfSubagent.Raw, ElevenLabs.SelfSubagent> =
  selfSubagentResponse;

export declare namespace SelfSubagent {
  export interface Raw {
    execution_mode?: SelfSubagentExecutionMode.Raw | null;
    timeout_secs?: number | null;
    description?: string | null;
  }
}
