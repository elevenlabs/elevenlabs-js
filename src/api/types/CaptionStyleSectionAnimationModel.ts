import * as core from '../../core';
import {
  CaptionStyleSectionAnimationModelEnterType,
  captionStyleSectionAnimationModelEnterType,
} from './CaptionStyleSectionAnimationModelEnterType';
import {
  CaptionStyleSectionAnimationModelExitType,
  captionStyleSectionAnimationModelExitType,
} from './CaptionStyleSectionAnimationModelExitType';

export interface CaptionStyleSectionAnimationModel {
  enterType: CaptionStyleSectionAnimationModelEnterType;
  exitType: CaptionStyleSectionAnimationModelExitType;
}
/**
 * zurg schema for the CaptionStyleSectionAnimationModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const captionStyleSectionAnimationModel: core.serialization.Schema<
  any,
  CaptionStyleSectionAnimationModel
> = core.serialization.object({
  enterType: core.serialization.property(
    'enter_type',
    core.serialization.lazy(() => captionStyleSectionAnimationModelEnterType),
  ),
  exitType: core.serialization.property(
    'exit_type',
    core.serialization.lazy(() => captionStyleSectionAnimationModelExitType),
  ),
});
export const captionStyleSectionAnimationModelResponse = captionStyleSectionAnimationModel;
export const captionStyleSectionAnimationModelRequest = captionStyleSectionAnimationModel;
