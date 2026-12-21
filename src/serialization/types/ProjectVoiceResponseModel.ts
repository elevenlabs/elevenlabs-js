import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectVoiceResponseModelRequest,
  projectVoiceResponseModelResponse,
} from '../../api/types/ProjectVoiceResponseModel';

export const ProjectVoiceResponseModel: core.serialization.Schema<
  ProjectVoiceResponseModel.Raw,
  ElevenLabs.ProjectVoiceResponseModel
> = projectVoiceResponseModelResponse;

export declare namespace ProjectVoiceResponseModel {
  export interface Raw {
    project_voice_ref_id: string;
    voice_id: string;
    alias: string;
    stability: number;
    similarity_boost: number;
    style: number;
    is_pinned: boolean;
    use_speaker_boost: boolean;
    volume_gain: number;
    speed: number;
  }
}
