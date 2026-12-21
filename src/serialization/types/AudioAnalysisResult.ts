import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioAnalysisResultRequest,
  audioAnalysisResultResponse,
} from '../../api/types/AudioAnalysisResult';
import type { AudioKeyMoment } from './AudioKeyMoment';
import type { AudioSegment } from './AudioSegment';

export const AudioAnalysisResult: core.serialization.Schema<
  AudioAnalysisResult.Raw,
  ElevenLabs.AudioAnalysisResult
> = audioAnalysisResultResponse;

export declare namespace AudioAnalysisResult {
  export interface Raw {
    title: string;
    description: string;
    content_type?: string | null;
    overall_pacing?: string | null;
    segments?: AudioSegment.Raw[] | null;
    key_moments?: AudioKeyMoment.Raw[] | null;
  }
}
