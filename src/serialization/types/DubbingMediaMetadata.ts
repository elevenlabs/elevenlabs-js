import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingMediaMetadataRequest,
  dubbingMediaMetadataResponse,
} from '../../api/types/DubbingMediaMetadata';

export const DubbingMediaMetadata: core.serialization.Schema<
  DubbingMediaMetadata.Raw,
  ElevenLabs.DubbingMediaMetadata
> = dubbingMediaMetadataResponse;

export declare namespace DubbingMediaMetadata {
  export interface Raw {
    content_type: string;
    duration: number;
  }
}
