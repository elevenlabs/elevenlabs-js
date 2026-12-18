import * as core from '../../core';
import { FailureState, failureState } from './FailureState';

export interface Failure {
  serviceId: string;
  toolCallId: string;
  toolName: string;
  toolDescription?: string;
  parameters: Record<string, unknown>;
  timestamp?: string;
  state: FailureState;
  errorMessage: string;
}
/**
 * zurg schema for the Failure model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const failure: core.serialization.Schema<any, Failure> = core.serialization.object({
  serviceId: core.serialization.property('service_id', core.serialization.string()),
  toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolDescription: core.serialization.property(
    'tool_description',
    core.serialization.string().optional(),
  ),
  parameters: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  timestamp: core.serialization.string().optional(),
  state: core.serialization.lazy(() => failureState),
  errorMessage: core.serialization.property('error_message', core.serialization.string()),
});
export const failureResponse = failure;
export const failureRequest = failure;
