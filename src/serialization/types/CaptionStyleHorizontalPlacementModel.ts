import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  captionStyleHorizontalPlacementModelRequest,
  captionStyleHorizontalPlacementModelResponse,
} from '../../api/types/CaptionStyleHorizontalPlacementModel';
import type { CaptionStyleHorizontalPlacementModelAlign } from './CaptionStyleHorizontalPlacementModelAlign';

export const CaptionStyleHorizontalPlacementModel: core.serialization.Schema<
  CaptionStyleHorizontalPlacementModel.Raw,
  ElevenLabs.CaptionStyleHorizontalPlacementModel
> = captionStyleHorizontalPlacementModelResponse;

export declare namespace CaptionStyleHorizontalPlacementModel {
  export interface Raw {
    align: CaptionStyleHorizontalPlacementModelAlign.Raw;
    translate_pct: number;
  }
}
