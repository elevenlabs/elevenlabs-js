import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createStringEnvironmentVariableRequestRequest,
  createStringEnvironmentVariableRequestResponse,
} from '../../api/types/CreateStringEnvironmentVariableRequest';
import type { CreateStringEnvironmentVariableRequestType } from './CreateStringEnvironmentVariableRequestType';

export const CreateStringEnvironmentVariableRequest: core.serialization.Schema<
  CreateStringEnvironmentVariableRequest.Raw,
  ElevenLabs.CreateStringEnvironmentVariableRequest
> = createStringEnvironmentVariableRequestResponse as unknown as core.serialization.Schema<
  CreateStringEnvironmentVariableRequest.Raw,
  ElevenLabs.CreateStringEnvironmentVariableRequest
>;

export declare namespace CreateStringEnvironmentVariableRequest {
  export interface Raw {
    type: CreateStringEnvironmentVariableRequestType.Raw;
    label: string;
    values: Record<string, string>;
  }
}
