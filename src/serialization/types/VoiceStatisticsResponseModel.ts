import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voiceStatisticsResponseModelRequest,
  voiceStatisticsResponseModelResponse,
} from '../../api/types/VoiceStatisticsResponseModel';

export const VoiceStatisticsResponseModel: core.serialization.Schema<
  VoiceStatisticsResponseModel.Raw,
  ElevenLabs.VoiceStatisticsResponseModel
> = voiceStatisticsResponseModelResponse;

export declare namespace VoiceStatisticsResponseModel {
  export interface Raw {
    project_voice_ref_id: string;
    characters_unconverted: number;
    characters_converted: number;
    credits_needed_to_convert?: number | null;
    voice_id?: string | null;
  }
}
