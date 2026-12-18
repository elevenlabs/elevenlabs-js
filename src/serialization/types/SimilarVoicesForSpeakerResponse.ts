import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  similarVoicesForSpeakerResponseRequest,
  similarVoicesForSpeakerResponseResponse,
} from '../../api/types/SimilarVoicesForSpeakerResponse';
import type { SimilarVoice } from './SimilarVoice';

export const SimilarVoicesForSpeakerResponse: core.serialization.Schema<
  SimilarVoicesForSpeakerResponse.Raw,
  ElevenLabs.SimilarVoicesForSpeakerResponse
> = similarVoicesForSpeakerResponseResponse;

export declare namespace SimilarVoicesForSpeakerResponse {
  export interface Raw {
    voices: SimilarVoice.Raw[];
  }
}
