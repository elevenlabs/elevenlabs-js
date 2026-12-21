import * as core from '../../core';
import { AgentOutputStatus, agentOutputStatus } from './AgentOutputStatus';
import { AgentOutputError, agentOutputError } from './AgentOutputError';
import {
  ClientToolCallRequiredAction,
  clientToolCallRequiredAction,
} from './ClientToolCallRequiredAction';

export interface StreamEndedData {
  status: AgentOutputStatus;
  error?: AgentOutputError;
  /** The actions the agent waits on. Answer each `client_tool_call` with a `client_tool_result` item in `input` to continue. */
  requiredActions?: ClientToolCallRequiredAction[];
}
/**
 * zurg schema for the StreamEndedData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const streamEndedData: core.serialization.Schema<any, StreamEndedData> =
  core.serialization.object({
    status: core.serialization.lazy(() => agentOutputStatus),
    error: core.serialization.lazy(() => agentOutputError).optional(),
    requiredActions: core.serialization.property(
      'required_actions',
      core.serialization
        .list(core.serialization.lazy(() => clientToolCallRequiredAction))
        .optional(),
    ),
  });
export const streamEndedDataResponse = streamEndedData;
export const streamEndedDataRequest = streamEndedData;
