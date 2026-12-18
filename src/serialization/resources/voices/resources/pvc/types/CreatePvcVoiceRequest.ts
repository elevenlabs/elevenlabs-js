import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createPvcVoiceRequestRequest,
  createPvcVoiceRequestResponse,
} from '../../../../../../api/resources/voices/resources/pvc/types/CreatePvcVoiceRequest';

export const CreatePvcVoiceRequest: core.serialization.Schema<
  CreatePvcVoiceRequest.Raw,
  ElevenLabs.voices.pvc.CreatePvcVoiceRequest
> = createPvcVoiceRequestResponse;

export declare namespace CreatePvcVoiceRequest {
  export interface Raw {
    name: string;
    language: string;
    description?: string | null;
    labels?: Record<string, string> | null;
  }
}
