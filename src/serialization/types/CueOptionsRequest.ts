import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  cueOptionsRequestRequest,
  cueOptionsRequestResponse,
} from '../../api/types/CueOptionsRequest';

export const CueOptionsRequest: core.serialization.Schema<
  CueOptionsRequest.Raw,
  ElevenLabs.CueOptionsRequest
> = cueOptionsRequestResponse;

export declare namespace CueOptionsRequest {
  export interface Raw {
    min_duration_ms?: number | null;
    max_duration_ms?: number | null;
    max_lines_per_cue?: number | null;
    max_chars_per_line?: number | null;
    max_chars_per_s?: number | null;
    min_gap_between_cues_frames?: number | null;
  }
}
