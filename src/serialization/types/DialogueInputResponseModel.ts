import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dialogueInputResponseModelRequest,
  dialogueInputResponseModelResponse,
} from '../../api/types/DialogueInputResponseModel';

export const DialogueInputResponseModel: core.serialization.Schema<
  DialogueInputResponseModel.Raw,
  ElevenLabs.DialogueInputResponseModel
> = dialogueInputResponseModelResponse;

export declare namespace DialogueInputResponseModel {
  export interface Raw {
    text: string;
    voice_id: string;
    voice_name: string;
  }
}
