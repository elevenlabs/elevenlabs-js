import * as core from '../../core';

/**
 * Workspace-wide user memory policy, applied to the memory of every agent in it.
 */
export interface WorkspaceUserMemorySettings {
  /** Days to retain a user's memories after their last conversation with an agent that has user memory on. None means the system default (365). A change applies to each user from their next such conversation. Unlimited retention is not expressible. Only a workspace admin can change it. */
  retentionDays?: number;
}
/**
 * zurg schema for the WorkspaceUserMemorySettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const workspaceUserMemorySettings: core.serialization.Schema<
  any,
  WorkspaceUserMemorySettings
> = core.serialization.object({
  retentionDays: core.serialization.property(
    'retention_days',
    core.serialization.number().optional(),
  ),
});
export const workspaceUserMemorySettingsResponse = workspaceUserMemorySettings;
export const workspaceUserMemorySettingsRequest = workspaceUserMemorySettings;
