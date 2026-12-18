import * as core from '../../core';
import {
  MusicFinetuneResponseModel,
  musicFinetuneResponseModel,
} from './MusicFinetuneResponseModel';

export interface MusicFinetunePageResponseModel {
  /** The finetunes in this page. */
  finetunes: MusicFinetuneResponseModel[];
  /** Cursor to pass as `cursor` to fetch the next page; `null` when there are no more results. */
  nextCursor?: string;
  /** Whether more finetunes are available beyond this page. */
  hasMore: boolean;
}
/**
 * zurg schema for the MusicFinetunePageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const musicFinetunePageResponseModel: core.serialization.Schema<
  any,
  MusicFinetunePageResponseModel
> = core.serialization.object({
  finetunes: core.serialization.list(core.serialization.lazy(() => musicFinetuneResponseModel)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const musicFinetunePageResponseModelResponse = musicFinetunePageResponseModel;
export const musicFinetunePageResponseModelRequest = musicFinetunePageResponseModel;
