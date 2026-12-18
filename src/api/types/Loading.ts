import * as core from '../../core';
import { LoadingState, loadingState } from './LoadingState';

export interface Loading {
  serviceId: string;
  toolCallId: string;
  toolName: string;
  toolDescription?: string;
  parameters: Record<string, unknown>;
  timestamp?: string;
  state: LoadingState;
}
/**
 * zurg schema for the Loading model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const loading: core.serialization.Schema<any, Loading> = core.serialization.object({
  serviceId: core.serialization.property('service_id', core.serialization.string()),
  toolCallId: core.serialization.property('tool_call_id', core.serialization.string()),
  toolName: core.serialization.property('tool_name', core.serialization.string()),
  toolDescription: core.serialization.property(
    'tool_description',
    core.serialization.string().optional(),
  ),
  parameters: core.serialization.record(core.serialization.string(), core.serialization.unknown()),
  timestamp: core.serialization.string().optional(),
  state: core.serialization.lazy(() => loadingState),
});
export const loadingResponse = loading;
export const loadingRequest = loading;
