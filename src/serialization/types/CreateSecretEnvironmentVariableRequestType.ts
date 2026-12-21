import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createSecretEnvironmentVariableRequestType } from '../../api/types/CreateSecretEnvironmentVariableRequestType';

export const CreateSecretEnvironmentVariableRequestType: core.serialization.Schema<
  CreateSecretEnvironmentVariableRequestType.Raw,
  ElevenLabs.CreateSecretEnvironmentVariableRequestType
> = createSecretEnvironmentVariableRequestType;

export declare namespace CreateSecretEnvironmentVariableRequestType {
  export type Raw = 'secret';
}
