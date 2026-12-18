import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voiceDesignPreviewResponseRequest,
  voiceDesignPreviewResponseResponse,
} from '../../api/types/VoiceDesignPreviewResponse';
import type { VoicePreviewResponseModel } from './VoicePreviewResponseModel';

export const VoiceDesignPreviewResponse: core.serialization.Schema<
  VoiceDesignPreviewResponse.Raw,
  ElevenLabs.VoiceDesignPreviewResponse
> = voiceDesignPreviewResponseResponse;

export declare namespace VoiceDesignPreviewResponse {
  export interface Raw {
    previews: VoicePreviewResponseModel.Raw[];
    text: string;
  }
}
