import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ttsOptimizeStreamingLatency } from '../../api/types/TtsOptimizeStreamingLatency';

export const TtsOptimizeStreamingLatency: core.serialization.Schema<
  TtsOptimizeStreamingLatency.Raw,
  ElevenLabs.TtsOptimizeStreamingLatency
> = ttsOptimizeStreamingLatency;

export declare namespace TtsOptimizeStreamingLatency {
  export type Raw = 0 | 1 | 2 | 3 | 4;
}
