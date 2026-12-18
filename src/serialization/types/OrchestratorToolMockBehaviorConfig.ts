import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  orchestratorToolMockBehaviorConfigRequest,
  orchestratorToolMockBehaviorConfigResponse,
} from '../../api/types/OrchestratorToolMockBehaviorConfig';
import type { MockNoMatchBehavior } from './MockNoMatchBehavior';
import type { MockingStrategy } from './MockingStrategy';

export const OrchestratorToolMockBehaviorConfig: core.serialization.Schema<
  OrchestratorToolMockBehaviorConfig.Raw,
  ElevenLabs.OrchestratorToolMockBehaviorConfig
> = orchestratorToolMockBehaviorConfigResponse;

export declare namespace OrchestratorToolMockBehaviorConfig {
  export interface Raw {
    mocking_strategy?: MockingStrategy.Raw | null;
    fallback_strategy?: MockNoMatchBehavior.Raw | null;
    mocked_tool_names?: string[] | null;
  }
}
