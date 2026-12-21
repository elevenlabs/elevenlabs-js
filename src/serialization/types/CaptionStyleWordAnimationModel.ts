import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  captionStyleWordAnimationModelRequest,
  captionStyleWordAnimationModelResponse,
} from '../../api/types/CaptionStyleWordAnimationModel';
import type { CaptionStyleWordAnimationModelEnterType } from './CaptionStyleWordAnimationModelEnterType';
import type { CaptionStyleWordAnimationModelExitType } from './CaptionStyleWordAnimationModelExitType';

export const CaptionStyleWordAnimationModel: core.serialization.Schema<
  CaptionStyleWordAnimationModel.Raw,
  ElevenLabs.CaptionStyleWordAnimationModel
> = captionStyleWordAnimationModelResponse;

export declare namespace CaptionStyleWordAnimationModel {
  export interface Raw {
    enter_type: CaptionStyleWordAnimationModelEnterType.Raw;
    exit_type: CaptionStyleWordAnimationModelExitType.Raw;
  }
}
