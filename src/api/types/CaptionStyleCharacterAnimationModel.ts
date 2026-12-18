import * as core from '../../core';
import {
  CaptionStyleCharacterAnimationModelEnterType,
  captionStyleCharacterAnimationModelEnterType,
} from './CaptionStyleCharacterAnimationModelEnterType';
import {
  CaptionStyleCharacterAnimationModelExitType,
  captionStyleCharacterAnimationModelExitType,
} from './CaptionStyleCharacterAnimationModelExitType';

export interface CaptionStyleCharacterAnimationModel {
  enterType: CaptionStyleCharacterAnimationModelEnterType;
  exitType: CaptionStyleCharacterAnimationModelExitType;
}
/**
 * zurg schema for the CaptionStyleCharacterAnimationModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const captionStyleCharacterAnimationModel: core.serialization.Schema<
  any,
  CaptionStyleCharacterAnimationModel
> = core.serialization.object({
  enterType: core.serialization.property(
    'enter_type',
    core.serialization.lazy(() => captionStyleCharacterAnimationModelEnterType),
  ),
  exitType: core.serialization.property(
    'exit_type',
    core.serialization.lazy(() => captionStyleCharacterAnimationModelExitType),
  ),
});
export const captionStyleCharacterAnimationModelResponse = captionStyleCharacterAnimationModel;
export const captionStyleCharacterAnimationModelRequest = captionStyleCharacterAnimationModel;
