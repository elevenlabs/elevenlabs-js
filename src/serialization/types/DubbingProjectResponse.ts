import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingProjectResponseRequest,
  dubbingProjectResponseResponse,
} from '../../api/types/DubbingProjectResponse';
import type { DubbingErrorResponse } from './DubbingErrorResponse';
import type { DubbingProjectResponseStatus } from './DubbingProjectResponseStatus';
import type { DubbingSourceMediaInfo } from './DubbingSourceMediaInfo';
import type { VoicesNotPermittedWarning } from './VoicesNotPermittedWarning';

export const DubbingProjectResponse: core.serialization.Schema<
  DubbingProjectResponse.Raw,
  ElevenLabs.DubbingProjectResponse
> = dubbingProjectResponseResponse;

export declare namespace DubbingProjectResponse {
  export interface Raw {
    project_id: string;
    status: DubbingProjectResponseStatus.Raw;
    reference?: string | null;
    source_language?: string | null;
    model_id?: string | null;
    media?: DubbingSourceMediaInfo.Raw | null;
    language_ids?: string[] | null;
    webhook_ids?: string[] | null;
    revision: number;
    error?: DubbingErrorResponse.Raw | null;
    warnings?: VoicesNotPermittedWarning.Raw[] | null;
    created_at: string;
    updated_at: string;
  }
}
