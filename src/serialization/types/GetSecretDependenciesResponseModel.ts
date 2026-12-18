import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getSecretDependenciesResponseModelRequest,
  getSecretDependenciesResponseModelResponse,
} from '../../api/types/GetSecretDependenciesResponseModel';
import type { GetSecretDependenciesResponseModelDependencies } from './GetSecretDependenciesResponseModelDependencies';

export const GetSecretDependenciesResponseModel: core.serialization.Schema<
  GetSecretDependenciesResponseModel.Raw,
  ElevenLabs.GetSecretDependenciesResponseModel
> = getSecretDependenciesResponseModelResponse;

export declare namespace GetSecretDependenciesResponseModel {
  export interface Raw {
    dependencies: GetSecretDependenciesResponseModelDependencies.Raw;
    next_cursor?: string | null;
  }
}
