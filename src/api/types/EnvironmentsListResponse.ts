import * as core from '../../core';
import { EnvironmentResponse, environmentResponse } from './EnvironmentResponse';

export interface EnvironmentsListResponse {
  /** All workspace environments, 'production' first. Variables without a value for an environment fall back to their production value. */
  environments: EnvironmentResponse[];
}
/**
 * zurg schema for the EnvironmentsListResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const environmentsListResponse: core.serialization.Schema<any, EnvironmentsListResponse> =
  core.serialization.object({
    environments: core.serialization.list(core.serialization.lazy(() => environmentResponse)),
  });
export const environmentsListResponseResponse = environmentsListResponse;
export const environmentsListResponseRequest = environmentsListResponse;
