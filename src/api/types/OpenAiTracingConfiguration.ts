import * as core from '../../core';

/**
 * Only ``group_id`` is acted on; ``workflow_name`` and ``metadata`` are kept so the echoed session matches the request.
 */
export interface OpenAiTracingConfiguration {
  /** Adds conversation to the group (case-insensitive, up to 64 chars). */
  groupId?: string;
  workflowName?: string;
  metadata?: Record<string, unknown>;
}
/**
 * zurg schema for the OpenAiTracingConfiguration model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiTracingConfiguration: core.serialization.Schema<
  any,
  OpenAiTracingConfiguration
> = core.serialization.object({
  groupId: core.serialization.property('group_id', core.serialization.string().optional()),
  workflowName: core.serialization.property(
    'workflow_name',
    core.serialization.string().optional(),
  ),
  metadata: core.serialization
    .record(core.serialization.string(), core.serialization.unknown())
    .optional(),
});
export const openAiTracingConfigurationResponse = openAiTracingConfiguration;
export const openAiTracingConfigurationRequest = openAiTracingConfiguration;
