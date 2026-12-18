import * as core from '../../core';
import { AttachedTestModel, attachedTestModel } from './AttachedTestModel';

/**
 * Settings for agent testing configuration.
 */
export interface AgentTestingSettings {
  /** List of test IDs that should be run for this agent */
  attachedTests?: AttachedTestModel[];
}
/**
 * zurg schema for the AgentTestingSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentTestingSettings: core.serialization.Schema<any, AgentTestingSettings> =
  core.serialization.object({
    attachedTests: core.serialization.property(
      'attached_tests',
      core.serialization.list(core.serialization.lazy(() => attachedTestModel)).optional(),
    ),
  });
export const agentTestingSettingsResponse = agentTestingSettings;
export const agentTestingSettingsRequest = agentTestingSettings;
