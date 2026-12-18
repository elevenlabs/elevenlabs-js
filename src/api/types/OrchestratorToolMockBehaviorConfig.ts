import * as core from '../../core';
import { MockingStrategy, mockingStrategy } from './MockingStrategy';
import { MockNoMatchBehavior, mockNoMatchBehavior } from './MockNoMatchBehavior';

/**
 * Orchestrator-side config: tools are identified by resolved names.
 */
export interface OrchestratorToolMockBehaviorConfig {
  mockingStrategy?: MockingStrategy;
  fallbackStrategy?: MockNoMatchBehavior;
  /** Tool names to mock. Only used when mocking_strategy is 'selected'. */
  mockedToolNames?: string[];
}
/**
 * zurg schema for the OrchestratorToolMockBehaviorConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const orchestratorToolMockBehaviorConfig: core.serialization.Schema<
  any,
  OrchestratorToolMockBehaviorConfig
> = core.serialization.object({
  mockingStrategy: core.serialization.property(
    'mocking_strategy',
    core.serialization.lazy(() => mockingStrategy).optional(),
  ),
  fallbackStrategy: core.serialization.property(
    'fallback_strategy',
    core.serialization.lazy(() => mockNoMatchBehavior).optional(),
  ),
  mockedToolNames: core.serialization.property(
    'mocked_tool_names',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const orchestratorToolMockBehaviorConfigResponse = orchestratorToolMockBehaviorConfig;
export const orchestratorToolMockBehaviorConfigRequest = orchestratorToolMockBehaviorConfig;
