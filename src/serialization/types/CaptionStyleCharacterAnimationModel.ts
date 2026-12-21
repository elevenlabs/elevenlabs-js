import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  captionStyleCharacterAnimationModelRequest,
  captionStyleCharacterAnimationModelResponse,
} from '../../api/types/CaptionStyleCharacterAnimationModel';
import type { CaptionStyleCharacterAnimationModelEnterType } from './CaptionStyleCharacterAnimationModelEnterType';
import type { CaptionStyleCharacterAnimationModelExitType } from './CaptionStyleCharacterAnimationModelExitType';

export const CaptionStyleCharacterAnimationModel: core.serialization.Schema<
  CaptionStyleCharacterAnimationModel.Raw,
  ElevenLabs.CaptionStyleCharacterAnimationModel
> = captionStyleCharacterAnimationModelResponse;

export declare namespace CaptionStyleCharacterAnimationModel {
  export interface Raw {
    enter_type: CaptionStyleCharacterAnimationModelEnterType.Raw;
    exit_type: CaptionStyleCharacterAnimationModelExitType.Raw;
  }
}
