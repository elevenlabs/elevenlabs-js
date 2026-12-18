import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  verifiedVoiceLanguageResponseModelRequest,
  verifiedVoiceLanguageResponseModelResponse,
} from '../../api/types/VerifiedVoiceLanguageResponseModel';

export const VerifiedVoiceLanguageResponseModel: core.serialization.Schema<
  VerifiedVoiceLanguageResponseModel.Raw,
  ElevenLabs.VerifiedVoiceLanguageResponseModel
> = verifiedVoiceLanguageResponseModelResponse;

export declare namespace VerifiedVoiceLanguageResponseModel {
  export interface Raw {
    language: string;
    model_id: string;
    accent?: string | null;
    locale?: string | null;
    preview_url?: string | null;
  }
}
