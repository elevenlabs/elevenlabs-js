import * as core from '../../core';
import { FinetuneVisibility, finetuneVisibility } from './FinetuneVisibility';
import { FinetuneCreatedBy, finetuneCreatedBy } from './FinetuneCreatedBy';
import { MusicFinetuneStatus, musicFinetuneStatus } from './MusicFinetuneStatus';
import {
  MusicFinetuneFailureReason,
  musicFinetuneFailureReason,
} from './MusicFinetuneFailureReason';

export interface MusicFinetuneResponseModel {
  /** Unique identifier of the finetune. */
  id: string;
  /** Name of the finetune. */
  name: string;
  /** Tags associated with the finetune. */
  tags: string[];
  /** Primary musical genre of the finetune. */
  primaryGenre?: string;
  /** The base music model the finetune was trained on. */
  modelId: string;
  /** When the finetune was created (UTC). */
  createdAt: Date;
  visibility: FinetuneVisibility;
  createdBy: FinetuneCreatedBy;
  status: MusicFinetuneStatus;
  /** Training progress from 0.0 to 1.0. */
  trainingProgress: number;
  /** Reason the finetune failed or was blocked, if applicable. */
  failureReason?: MusicFinetuneFailureReason;
}
/**
 * zurg schema for the MusicFinetuneResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const musicFinetuneResponseModel: core.serialization.Schema<
  any,
  MusicFinetuneResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
  tags: core.serialization.list(core.serialization.string()),
  primaryGenre: core.serialization.property(
    'primary_genre',
    core.serialization.string().optional(),
  ),
  modelId: core.serialization.property('model_id', core.serialization.string()),
  createdAt: core.serialization.property('created_at', core.serialization.date()),
  visibility: core.serialization.lazy(() => finetuneVisibility),
  createdBy: core.serialization.property(
    'created_by',
    core.serialization.lazy(() => finetuneCreatedBy),
  ),
  status: core.serialization.lazy(() => musicFinetuneStatus),
  trainingProgress: core.serialization.property('training_progress', core.serialization.number()),
  failureReason: core.serialization.property(
    'failure_reason',
    core.serialization.lazy(() => musicFinetuneFailureReason).optional(),
  ),
});
export const musicFinetuneResponseModelResponse = musicFinetuneResponseModel;
export const musicFinetuneResponseModelRequest = musicFinetuneResponseModel;
