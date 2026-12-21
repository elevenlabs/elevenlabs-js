import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createStringEnvironmentVariableRequestType } from '../../api/types/CreateStringEnvironmentVariableRequestType';

export const CreateStringEnvironmentVariableRequestType: core.serialization.Schema<
  CreateStringEnvironmentVariableRequestType.Raw,
  ElevenLabs.CreateStringEnvironmentVariableRequestType
> = createStringEnvironmentVariableRequestType;

export declare namespace CreateStringEnvironmentVariableRequestType {
  export type Raw = 'string';
}
