import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  captionStyleSectionAnimationModelRequest,
  captionStyleSectionAnimationModelResponse,
} from '../../api/types/CaptionStyleSectionAnimationModel';
import type { CaptionStyleSectionAnimationModelEnterType } from './CaptionStyleSectionAnimationModelEnterType';
import type { CaptionStyleSectionAnimationModelExitType } from './CaptionStyleSectionAnimationModelExitType';

export const CaptionStyleSectionAnimationModel: core.serialization.Schema<
  CaptionStyleSectionAnimationModel.Raw,
  ElevenLabs.CaptionStyleSectionAnimationModel
> = captionStyleSectionAnimationModelResponse;

export declare namespace CaptionStyleSectionAnimationModel {
  export interface Raw {
    enter_type: CaptionStyleSectionAnimationModelEnterType.Raw;
    exit_type: CaptionStyleSectionAnimationModelExitType.Raw;
  }
}
