import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  createEnvironmentRequestRequest,
  createEnvironmentRequestResponse,
} from '../../../../api/resources/environments/types/CreateEnvironmentRequest';

export const CreateEnvironmentRequest: core.serialization.Schema<
  CreateEnvironmentRequest.Raw,
  ElevenLabs.environments.CreateEnvironmentRequest
> = createEnvironmentRequestResponse;

export declare namespace CreateEnvironmentRequest {
  export interface Raw {
    name: string;
  }
}
