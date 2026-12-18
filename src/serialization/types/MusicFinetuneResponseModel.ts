import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  musicFinetuneResponseModelRequest,
  musicFinetuneResponseModelResponse,
} from '../../api/types/MusicFinetuneResponseModel';
import type { FinetuneCreatedBy } from './FinetuneCreatedBy';
import type { FinetuneVisibility } from './FinetuneVisibility';
import type { MusicFinetuneFailureReason } from './MusicFinetuneFailureReason';
import type { MusicFinetuneStatus } from './MusicFinetuneStatus';

export const MusicFinetuneResponseModel: core.serialization.Schema<
  MusicFinetuneResponseModel.Raw,
  ElevenLabs.MusicFinetuneResponseModel
> = musicFinetuneResponseModelResponse;

export declare namespace MusicFinetuneResponseModel {
  export interface Raw {
    id: string;
    name: string;
    tags: string[];
    primary_genre?: string | null;
    model_id: string;
    created_at: string;
    visibility: FinetuneVisibility.Raw;
    created_by: FinetuneCreatedBy.Raw;
    status: MusicFinetuneStatus.Raw;
    training_progress: number;
    failure_reason?: MusicFinetuneFailureReason.Raw | null;
  }
}
