import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { canvasPlacementRequest, canvasPlacementResponse } from '../../api/types/CanvasPlacement';

export const CanvasPlacement: core.serialization.Schema<
  CanvasPlacement.Raw,
  ElevenLabs.CanvasPlacement
> = canvasPlacementResponse;

export declare namespace CanvasPlacement {
  export interface Raw {
    x_relative?: number | null;
    y_relative?: number | null;
    scale_x?: number | null;
    scale_y?: number | null;
    pivot_x?: number | null;
    pivot_y?: number | null;
    skew_x?: number | null;
    skew_y?: number | null;
    crop_top?: number | null;
    crop_right?: number | null;
    crop_bottom?: number | null;
    crop_left?: number | null;
    flip_x?: boolean | null;
    flip_y?: boolean | null;
  }
}
