import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  musicFinetunePageResponseModelRequest,
  musicFinetunePageResponseModelResponse,
} from '../../api/types/MusicFinetunePageResponseModel';
import type { MusicFinetuneResponseModel } from './MusicFinetuneResponseModel';

export const MusicFinetunePageResponseModel: core.serialization.Schema<
  MusicFinetunePageResponseModel.Raw,
  ElevenLabs.MusicFinetunePageResponseModel
> = musicFinetunePageResponseModelResponse;

export declare namespace MusicFinetunePageResponseModel {
  export interface Raw {
    finetunes: MusicFinetuneResponseModel.Raw[];
    next_cursor: string | null;
    has_more: boolean;
  }
}
