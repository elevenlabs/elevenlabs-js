import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  libraryVoiceMatchResponseModelRequest,
  libraryVoiceMatchResponseModelResponse,
} from '../../api/types/LibraryVoiceMatchResponseModel';

export const LibraryVoiceMatchResponseModel: core.serialization.Schema<
  LibraryVoiceMatchResponseModel.Raw,
  ElevenLabs.LibraryVoiceMatchResponseModel
> = libraryVoiceMatchResponseModelResponse;

export declare namespace LibraryVoiceMatchResponseModel {
  export interface Raw {
    library_voice_id: string;
    public_owner_id: string;
  }
}
