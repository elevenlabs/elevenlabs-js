import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceSegmentRequest, voiceSegmentResponse } from '../../api/types/VoiceSegment';

export const VoiceSegment: core.serialization.Schema<VoiceSegment.Raw, ElevenLabs.VoiceSegment> =
  voiceSegmentResponse;

export declare namespace VoiceSegment {
  export interface Raw {
    voice_id: string;
    start_time_seconds: number;
    end_time_seconds: number;
    character_start_index: number;
    character_end_index: number;
    dialogue_input_index: number;
  }
}
