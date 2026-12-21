import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingLanguageOutputsRequest,
  dubbingLanguageOutputsResponse,
} from '../../api/types/DubbingLanguageOutputs';

export const DubbingLanguageOutputs: core.serialization.Schema<
  DubbingLanguageOutputs.Raw,
  ElevenLabs.DubbingLanguageOutputs
> = dubbingLanguageOutputsResponse;

export declare namespace DubbingLanguageOutputs {
  export interface Raw {
    lossless_audio?: string | null;
    subtitles?: string | null;
  }
}
