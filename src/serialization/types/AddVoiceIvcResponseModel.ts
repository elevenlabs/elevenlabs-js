import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addVoiceIvcResponseModelRequest,
  addVoiceIvcResponseModelResponse,
} from '../../api/types/AddVoiceIvcResponseModel';
import type { LibraryVoiceMatchResponseModel } from './LibraryVoiceMatchResponseModel';

export const AddVoiceIvcResponseModel: core.serialization.Schema<
  AddVoiceIvcResponseModel.Raw,
  ElevenLabs.AddVoiceIvcResponseModel
> = addVoiceIvcResponseModelResponse;

export declare namespace AddVoiceIvcResponseModel {
  export interface Raw {
    voice_id: string;
    requires_verification: boolean;
    library_voice_match?: LibraryVoiceMatchResponseModel.Raw | null;
  }
}
