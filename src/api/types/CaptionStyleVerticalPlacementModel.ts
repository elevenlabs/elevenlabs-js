import * as core from '../../core';
import {
  CaptionStyleVerticalPlacementModelAlign,
  captionStyleVerticalPlacementModelAlign,
} from './CaptionStyleVerticalPlacementModelAlign';

export interface CaptionStyleVerticalPlacementModel {
  align: CaptionStyleVerticalPlacementModelAlign;
  translatePct: number;
}
/**
 * zurg schema for the CaptionStyleVerticalPlacementModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const captionStyleVerticalPlacementModel: core.serialization.Schema<
  any,
  CaptionStyleVerticalPlacementModel
> = core.serialization.object({
  align: core.serialization.lazy(() => captionStyleVerticalPlacementModelAlign),
  translatePct: core.serialization.property('translate_pct', core.serialization.number()),
});
export const captionStyleVerticalPlacementModelResponse = captionStyleVerticalPlacementModel;
export const captionStyleVerticalPlacementModelRequest = captionStyleVerticalPlacementModel;
