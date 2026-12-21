import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingLanguageResponseRequest,
  dubbingLanguageResponseResponse,
} from '../../api/types/DubbingLanguageResponse';
import type { DubbingErrorResponse } from './DubbingErrorResponse';
import type { DubbingLanguageOutputs } from './DubbingLanguageOutputs';
import type { DubbingLanguageResponseStatus } from './DubbingLanguageResponseStatus';
import type { DubbingVoiceSettings } from './DubbingVoiceSettings';
import type { VoicesNotPermittedWarning } from './VoicesNotPermittedWarning';

export const DubbingLanguageResponse: core.serialization.Schema<
  DubbingLanguageResponse.Raw,
  ElevenLabs.DubbingLanguageResponse
> = dubbingLanguageResponseResponse;

export declare namespace DubbingLanguageResponse {
  export interface Raw {
    language_id: string;
    project_id: string;
    target_language: string;
    status: DubbingLanguageResponseStatus.Raw;
    model_id?: string | null;
    voice_settings?: DubbingVoiceSettings.Raw | null;
    outputs?: DubbingLanguageOutputs.Raw | null;
    revision: number;
    output_revision?: number | null;
    error?: DubbingErrorResponse.Raw | null;
    warnings?: VoicesNotPermittedWarning.Raw[] | null;
    created_at: string;
    updated_at: string;
  }
}
