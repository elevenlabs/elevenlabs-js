import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  duplicateSpeechEngineRequestRequest,
  duplicateSpeechEngineRequestResponse,
} from '../../api/types/DuplicateSpeechEngineRequest';

export const DuplicateSpeechEngineRequest: core.serialization.Schema<
  DuplicateSpeechEngineRequest.Raw,
  ElevenLabs.DuplicateSpeechEngineRequest
> = duplicateSpeechEngineRequestResponse;

export declare namespace DuplicateSpeechEngineRequest {
  export interface Raw {
    name?: string | null;
  }
}
