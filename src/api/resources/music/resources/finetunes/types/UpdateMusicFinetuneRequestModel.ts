import * as core from '../../../../../../core';
import {
  UpdateMusicFinetuneRequestModelVisibility,
  updateMusicFinetuneRequestModelVisibility,
} from './UpdateMusicFinetuneRequestModelVisibility';

export interface UpdateMusicFinetuneRequestModel {
  /** Updated name for the finetune. */
  name?: string;
  /** Replacement set of tags. */
  tags?: string[];
  /** Updated primary musical genre. */
  primaryGenre?: string;
  /** Finetune visibility. Only 'private' and 'workspace' can be set. */
  visibility?: UpdateMusicFinetuneRequestModelVisibility;
}
/**
 * zurg schema for the UpdateMusicFinetuneRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateMusicFinetuneRequestModel: core.serialization.Schema<
  any,
  UpdateMusicFinetuneRequestModel
> = core.serialization.object({
  name: core.serialization.string().optional(),
  tags: core.serialization.list(core.serialization.string()).optional(),
  primaryGenre: core.serialization.property(
    'primary_genre',
    core.serialization.string().optional(),
  ),
  visibility: core.serialization.lazy(() => updateMusicFinetuneRequestModelVisibility).optional(),
});
export const updateMusicFinetuneRequestModelResponse = updateMusicFinetuneRequestModel;
export const updateMusicFinetuneRequestModelRequest = updateMusicFinetuneRequestModel;
