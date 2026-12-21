import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  updateEnvironmentVariableRequestValuesValueRequest,
  updateEnvironmentVariableRequestValuesValueResponse,
} from '../../../../api/resources/environmentVariables/types/UpdateEnvironmentVariableRequestValuesValue';
import type { EnvironmentVariableAuthConnectionValueRequest } from '../../../types/EnvironmentVariableAuthConnectionValueRequest';
import type { EnvironmentVariableSecretValueRequest } from '../../../types/EnvironmentVariableSecretValueRequest';

export const UpdateEnvironmentVariableRequestValuesValue: core.serialization.Schema<
  UpdateEnvironmentVariableRequestValuesValue.Raw,
  ElevenLabs.environmentVariables.UpdateEnvironmentVariableRequestValuesValue
> = updateEnvironmentVariableRequestValuesValueResponse;

export declare namespace UpdateEnvironmentVariableRequestValuesValue {
  export type Raw =
    | string
    | EnvironmentVariableSecretValueRequest.Raw
    | EnvironmentVariableAuthConnectionValueRequest.Raw;
}
