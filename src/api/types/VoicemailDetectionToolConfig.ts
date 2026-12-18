import * as core from '../../core';

/**
 * End the call when the agent detects a voicemail greeting instead of a human.

The agent can leave a spoken message before hanging up, run a saved tool
after the call ends, do both, or do neither.
 */
export interface VoicemailDetectionToolConfig {
  /** Optional message to leave on voicemail when detected. If not provided, the call will end immediately when voicemail is detected. Supports dynamic variables (e.g., {{system__time}}, {{system__call_duration_secs}}, {{custom_variable}}). */
  voicemailMessage?: string;
  /** ID of an existing workspace webhook, integration webhook, or code tool. Set this on the agent, not a workflow node. When voicemail is detected, the agent collects the tool's inputs and runs it after the call ends, even if no voicemail_message is set. For example, select a tool that sends the recipient a WhatsApp message. Set to null for no follow-up. The tool does not run in simulations or in workspaces that require PCI compliance. */
  followUpToolId?: string;
}
/**
 * zurg schema for the VoicemailDetectionToolConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voicemailDetectionToolConfig: core.serialization.Schema<
  any,
  VoicemailDetectionToolConfig
> = core.serialization.object({
  voicemailMessage: core.serialization.property(
    'voicemail_message',
    core.serialization.string().optional(),
  ),
  followUpToolId: core.serialization.property(
    'follow_up_tool_id',
    core.serialization.string().optional(),
  ),
});
export const voicemailDetectionToolConfigResponse = voicemailDetectionToolConfig;
export const voicemailDetectionToolConfigRequest = voicemailDetectionToolConfig;
