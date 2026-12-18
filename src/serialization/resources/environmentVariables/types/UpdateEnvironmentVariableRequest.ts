import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  updateEnvironmentVariableRequestRequest,
  updateEnvironmentVariableRequestResponse,
} from '../../../../api/resources/environmentVariables/types/UpdateEnvironmentVariableRequest';
import type { UpdateEnvironmentVariableRequestValuesValue } from './UpdateEnvironmentVariableRequestValuesValue';

export const UpdateEnvironmentVariableRequest: core.serialization.Schema<
  UpdateEnvironmentVariableRequest.Raw,
  ElevenLabs.environmentVariables.UpdateEnvironmentVariableRequest
> = updateEnvironmentVariableRequestResponse;

export declare namespace UpdateEnvironmentVariableRequest {
  export interface Raw {
    values: Record<string, UpdateEnvironmentVariableRequestValuesValue.Raw | null | undefined>;
  }
}
