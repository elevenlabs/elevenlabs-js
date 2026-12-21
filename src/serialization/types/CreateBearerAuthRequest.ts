import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createBearerAuthRequestRequest,
  createBearerAuthRequestResponse,
} from '../../api/types/CreateBearerAuthRequest';

export const CreateBearerAuthRequest: core.serialization.Schema<
  CreateBearerAuthRequest.Raw,
  ElevenLabs.CreateBearerAuthRequest
> = createBearerAuthRequestResponse;

export declare namespace CreateBearerAuthRequest {
  export interface Raw {
    name: string;
    provider: string;
    token: string;
  }
}
