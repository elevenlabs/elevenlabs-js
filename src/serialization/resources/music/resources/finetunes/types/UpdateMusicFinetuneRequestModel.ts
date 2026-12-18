import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateMusicFinetuneRequestModelRequest,
  updateMusicFinetuneRequestModelResponse,
} from '../../../../../../api/resources/music/resources/finetunes/types/UpdateMusicFinetuneRequestModel';
import type { UpdateMusicFinetuneRequestModelVisibility } from './UpdateMusicFinetuneRequestModelVisibility';

export const UpdateMusicFinetuneRequestModel: core.serialization.Schema<
  UpdateMusicFinetuneRequestModel.Raw,
  ElevenLabs.music.finetunes.UpdateMusicFinetuneRequestModel
> = updateMusicFinetuneRequestModelResponse;

export declare namespace UpdateMusicFinetuneRequestModel {
  export interface Raw {
    name?: string | null;
    tags?: string[] | null;
    primary_genre?: string | null;
    visibility?: UpdateMusicFinetuneRequestModelVisibility.Raw | null;
  }
}
