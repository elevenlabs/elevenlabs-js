import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingMetadataResponseRequest,
  dubbingMetadataResponseResponse,
} from '../../api/types/DubbingMetadataResponse';
import type { DubbingMediaMetadata } from './DubbingMediaMetadata';

export const DubbingMetadataResponse: core.serialization.Schema<
  DubbingMetadataResponse.Raw,
  ElevenLabs.DubbingMetadataResponse
> = dubbingMetadataResponseResponse;

export declare namespace DubbingMetadataResponse {
  export interface Raw {
    dubbing_id: string;
    name: string;
    status: string;
    source_language: string | null;
    target_languages: string[];
    editable?: boolean | null;
    created_at: string;
    media_metadata?: DubbingMediaMetadata.Raw | null;
    error?: string | null;
  }
}
