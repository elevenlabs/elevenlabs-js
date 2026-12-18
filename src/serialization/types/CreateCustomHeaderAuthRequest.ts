import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createCustomHeaderAuthRequestRequest,
  createCustomHeaderAuthRequestResponse,
} from '../../api/types/CreateCustomHeaderAuthRequest';

export const CreateCustomHeaderAuthRequest: core.serialization.Schema<
  CreateCustomHeaderAuthRequest.Raw,
  ElevenLabs.CreateCustomHeaderAuthRequest
> = createCustomHeaderAuthRequestResponse;

export declare namespace CreateCustomHeaderAuthRequest {
  export interface Raw {
    name: string;
    provider: string;
    header_name: string;
    token: string;
  }
}
