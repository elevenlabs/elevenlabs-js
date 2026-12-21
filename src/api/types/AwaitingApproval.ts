import * as core from '../../core';
import { AwaitingApprovalState, awaitingApprovalState } from './AwaitingApprovalState';

export interface AwaitingApproval {
  serviceId: string;
  toolCallId: string;
  toolName: string;
  toolDescription?: string;
  parameters: Record<string, unknown>;
  timestamp?: string;
  state: AwaitingApprovalState;
  /** Timeout in seconds for user approval */
  approvalTimeoutSecs?: number;
}
/**
 * zurg schema for the AwaitingApproval model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const awaitingApproval: core.serialization.Schema<any, AwaitingApproval> =
  core.serialization.object({
    serviceId: core.serialization.property('service_id', core.serialization.string()),
    toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
    toolName: core.serialization.property('tool_name', core.serialization.string()),
    toolDescription: core.serialization.property(
      'tool_description',
      core.serialization.string().optional(),
    ),
    parameters: core.serialization.record(
      core.serialization.string(),
      core.serialization.unknown(),
    ),
    timestamp: core.serialization.string().optional(),
    state: core.serialization.lazy(() => awaitingApprovalState),
    approvalTimeoutSecs: core.serialization.property(
      'approval_timeout_secs',
      core.serialization.number().optional(),
    ),
  });
export const awaitingApprovalResponse = awaitingApproval;
export const awaitingApprovalRequest = awaitingApproval;
