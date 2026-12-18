import * as core from '../../core';
import {
  CreateStringEnvironmentVariableRequestType,
  createStringEnvironmentVariableRequestType,
} from './CreateStringEnvironmentVariableRequestType';

export interface CreateStringEnvironmentVariableRequest {
  type: 'string';
  /** Unique label for the environment variable. */
  label: string;
  /** Environment-specific values. Must include 'production' key. */
  values: Record<string, string>;
}
/**
 * zurg schema for the CreateStringEnvironmentVariableRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createStringEnvironmentVariableRequest: core.serialization.Schema<
  any,
  CreateStringEnvironmentVariableRequest
> = core.serialization.object({
  label: core.serialization.string(),
  values: core.serialization.record(core.serialization.string(), core.serialization.string()),
}) as unknown as core.serialization.Schema<any, CreateStringEnvironmentVariableRequest>;
export const createStringEnvironmentVariableRequestResponse =
  createStringEnvironmentVariableRequest;
export const createStringEnvironmentVariableRequestRequest = createStringEnvironmentVariableRequest;
