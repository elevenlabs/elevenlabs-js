import * as core from '../../core';
import { MockingStrategy, mockingStrategy } from './MockingStrategy';
import { MockNoMatchBehavior, mockNoMatchBehavior } from './MockNoMatchBehavior';

/**
 * Simulation/preview-side config: tools are identified by IDs, resolved to names at runtime.
 */
export interface SimulationToolMockBehaviorConfig {
  mockingStrategy?: MockingStrategy;
  fallbackStrategy?: MockNoMatchBehavior;
  /** Tool IDs to mock. Resolved to tool names before being passed to the orchestrator. */
  mockedToolIds?: string[];
}
/**
 * zurg schema for the SimulationToolMockBehaviorConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const simulationToolMockBehaviorConfig: core.serialization.Schema<
  any,
  SimulationToolMockBehaviorConfig
> = core.serialization.object({
  mockingStrategy: core.serialization.property(
    'mocking_strategy',
    core.serialization.lazy(() => mockingStrategy).optional(),
  ),
  fallbackStrategy: core.serialization.property(
    'fallback_strategy',
    core.serialization.lazy(() => mockNoMatchBehavior).optional(),
  ),
  mockedToolIds: core.serialization.property(
    'mocked_tool_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const simulationToolMockBehaviorConfigResponse = simulationToolMockBehaviorConfig;
export const simulationToolMockBehaviorConfigRequest = simulationToolMockBehaviorConfig;
