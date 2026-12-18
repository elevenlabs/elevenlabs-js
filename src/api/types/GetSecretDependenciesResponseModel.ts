import * as core from '../../core';
import {
  GetSecretDependenciesResponseModelDependencies,
  getSecretDependenciesResponseModelDependencies,
} from './GetSecretDependenciesResponseModelDependencies';

export interface GetSecretDependenciesResponseModel {
  dependencies: GetSecretDependenciesResponseModelDependencies;
  /** Cursor for fetching the next page of dependencies */
  nextCursor?: string;
}
/**
 * zurg schema for the GetSecretDependenciesResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getSecretDependenciesResponseModel: core.serialization.Schema<
  any,
  GetSecretDependenciesResponseModel
> = core.serialization.object({
  dependencies: core.serialization.lazy(() => getSecretDependenciesResponseModelDependencies),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
});
export const getSecretDependenciesResponseModelResponse = getSecretDependenciesResponseModel;
export const getSecretDependenciesResponseModelRequest = getSecretDependenciesResponseModel;
