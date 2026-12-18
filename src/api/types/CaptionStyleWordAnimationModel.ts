import * as core from '../../core';
import {
  CaptionStyleWordAnimationModelEnterType,
  captionStyleWordAnimationModelEnterType,
} from './CaptionStyleWordAnimationModelEnterType';
import {
  CaptionStyleWordAnimationModelExitType,
  captionStyleWordAnimationModelExitType,
} from './CaptionStyleWordAnimationModelExitType';

export interface CaptionStyleWordAnimationModel {
  enterType: CaptionStyleWordAnimationModelEnterType;
  exitType: CaptionStyleWordAnimationModelExitType;
}
/**
 * zurg schema for the CaptionStyleWordAnimationModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const captionStyleWordAnimationModel: core.serialization.Schema<
  any,
  CaptionStyleWordAnimationModel
> = core.serialization.object({
  enterType: core.serialization.property(
    'enter_type',
    core.serialization.lazy(() => captionStyleWordAnimationModelEnterType),
  ),
  exitType: core.serialization.property(
    'exit_type',
    core.serialization.lazy(() => captionStyleWordAnimationModelExitType),
  ),
});
export const captionStyleWordAnimationModelResponse = captionStyleWordAnimationModel;
export const captionStyleWordAnimationModelRequest = captionStyleWordAnimationModel;
