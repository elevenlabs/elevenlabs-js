import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  largeResultHandlingRequest,
  largeResultHandlingResponse,
} from '../../api/types/LargeResultHandling';

export const LargeResultHandling: core.serialization.Schema<
  LargeResultHandling.Raw,
  ElevenLabs.LargeResultHandling
> = largeResultHandlingResponse;

export declare namespace LargeResultHandling {
  export interface Raw {
    enabled: boolean;
    max_text_result_length?: number | null;
    max_voice_result_length?: number | null;
  }
}
