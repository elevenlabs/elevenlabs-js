import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  captionStyleVerticalPlacementModelRequest,
  captionStyleVerticalPlacementModelResponse,
} from '../../api/types/CaptionStyleVerticalPlacementModel';
import type { CaptionStyleVerticalPlacementModelAlign } from './CaptionStyleVerticalPlacementModelAlign';

export const CaptionStyleVerticalPlacementModel: core.serialization.Schema<
  CaptionStyleVerticalPlacementModel.Raw,
  ElevenLabs.CaptionStyleVerticalPlacementModel
> = captionStyleVerticalPlacementModelResponse;

export declare namespace CaptionStyleVerticalPlacementModel {
  export interface Raw {
    align: CaptionStyleVerticalPlacementModelAlign.Raw;
    translate_pct: number;
  }
}
