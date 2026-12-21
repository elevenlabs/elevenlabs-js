import * as core from '../../core';
import {
  CaptionStyleHorizontalPlacementModelAlign,
  captionStyleHorizontalPlacementModelAlign,
} from './CaptionStyleHorizontalPlacementModelAlign';

export interface CaptionStyleHorizontalPlacementModel {
  align: CaptionStyleHorizontalPlacementModelAlign;
  translatePct: number;
}
/**
 * zurg schema for the CaptionStyleHorizontalPlacementModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const captionStyleHorizontalPlacementModel: core.serialization.Schema<
  any,
  CaptionStyleHorizontalPlacementModel
> = core.serialization.object({
  align: core.serialization.lazy(() => captionStyleHorizontalPlacementModelAlign),
  translatePct: core.serialization.property('translate_pct', core.serialization.number()),
});
export const captionStyleHorizontalPlacementModelResponse = captionStyleHorizontalPlacementModel;
export const captionStyleHorizontalPlacementModelRequest = captionStyleHorizontalPlacementModel;
