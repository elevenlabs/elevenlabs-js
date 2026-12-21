import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speakerSeparationResponseModelRequest,
  speakerSeparationResponseModelResponse,
} from '../../api/types/SpeakerSeparationResponseModel';
import type { SpeakerResponseModel } from './SpeakerResponseModel';
import type { SpeakerSeparationResponseModelStatus } from './SpeakerSeparationResponseModelStatus';

export const SpeakerSeparationResponseModel: core.serialization.Schema<
  SpeakerSeparationResponseModel.Raw,
  ElevenLabs.SpeakerSeparationResponseModel
> = speakerSeparationResponseModelResponse;

export declare namespace SpeakerSeparationResponseModel {
  export interface Raw {
    voice_id: string;
    sample_id: string;
    status: SpeakerSeparationResponseModelStatus.Raw;
    speakers?: Record<string, SpeakerResponseModel.Raw> | null;
    selected_speaker_ids?: string[] | null;
  }
}
