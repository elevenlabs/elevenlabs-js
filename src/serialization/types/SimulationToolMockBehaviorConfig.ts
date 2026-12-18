import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  simulationToolMockBehaviorConfigRequest,
  simulationToolMockBehaviorConfigResponse,
} from '../../api/types/SimulationToolMockBehaviorConfig';
import type { MockNoMatchBehavior } from './MockNoMatchBehavior';
import type { MockingStrategy } from './MockingStrategy';

export const SimulationToolMockBehaviorConfig: core.serialization.Schema<
  SimulationToolMockBehaviorConfig.Raw,
  ElevenLabs.SimulationToolMockBehaviorConfig
> = simulationToolMockBehaviorConfigResponse;

export declare namespace SimulationToolMockBehaviorConfig {
  export interface Raw {
    mocking_strategy?: MockingStrategy.Raw | null;
    fallback_strategy?: MockNoMatchBehavior.Raw | null;
    mocked_tool_ids?: string[] | null;
  }
}
