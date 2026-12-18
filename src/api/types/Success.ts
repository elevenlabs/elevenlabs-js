import * as core from '../../core';
import { SuccessState, successState } from './SuccessState';

export interface Success {
  serviceId: string;
  toolCallId: string;
  toolName: string;
  toolDescription?: string;
  parameters: Record<string, unknown>;
  timestamp?: string;
  state: SuccessState;
  result: Record<string, unknown>[];
}
/**
 * zurg schema for the Success model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const success: core.serialization.Schema<any, Success> = core.serialization.object({
  serviceId: core.serialization.property('service_id', core.serialization.string()),
  toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolDescription: core.serialization.property(
    'tool_description',
    core.serialization.string().optional(),
  ),
  parameters: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  timestamp: core.serialization.string().optional(),
  state: core.serialization.lazy(() => successState),
  result: core.serialization.list(
    core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  ),
});
export const successResponse = success;
export const successRequest = success;
