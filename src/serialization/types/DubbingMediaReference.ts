import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingMediaReferenceRequest,
  dubbingMediaReferenceResponse,
} from '../../api/types/DubbingMediaReference';

export const DubbingMediaReference: core.serialization.Schema<
  DubbingMediaReference.Raw,
  ElevenLabs.DubbingMediaReference
> = dubbingMediaReferenceResponse;

export declare namespace DubbingMediaReference {
  export interface Raw {
    src: string;
    content_type: string;
    bucket_name: string;
    random_path_slug: string;
    duration_secs: number;
    is_audio: boolean;
    url: string;
  }
}
