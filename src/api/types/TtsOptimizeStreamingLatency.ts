import * as core from '../../core';

export const ttsOptimizeStreamingLatency: core.serialization.Schema<
  any,
  TtsOptimizeStreamingLatency
> = core.serialization.number() as unknown as core.serialization.Schema<
  any,
  TtsOptimizeStreamingLatency
>;

export type TtsOptimizeStreamingLatency = 0 | 1 | 2 | 3 | 4;
