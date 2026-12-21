import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createBasicAuthRequestRequest,
  createBasicAuthRequestResponse,
} from '../../api/types/CreateBasicAuthRequest';

export const CreateBasicAuthRequest: core.serialization.Schema<
  CreateBasicAuthRequest.Raw,
  ElevenLabs.CreateBasicAuthRequest
> = createBasicAuthRequestResponse;

export declare namespace CreateBasicAuthRequest {
  export interface Raw {
    name: string;
    provider: string;
    username: string;
    password: string;
  }
}
