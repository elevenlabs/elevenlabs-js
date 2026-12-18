import * as core from '../../core';

/**
 * Defines asset positioning and transformation on canvas.
 */
export interface CanvasPlacement {
  xRelative?: number;
  yRelative?: number;
  scaleX?: number;
  scaleY?: number;
  pivotX?: number;
  pivotY?: number;
  skewX?: number;
  skewY?: number;
  cropTop?: number;
  cropRight?: number;
  cropBottom?: number;
  cropLeft?: number;
  flipX?: boolean;
  flipY?: boolean;
}
/**
 * zurg schema for the CanvasPlacement model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const canvasPlacement: core.serialization.Schema<any, CanvasPlacement> =
  core.serialization.object({
    xRelative: core.serialization.property('x_relative', core.serialization.number().optional()),
    yRelative: core.serialization.property('y_relative', core.serialization.number().optional()),
    scaleX: core.serialization.property('scale_x', core.serialization.number().optional()),
    scaleY: core.serialization.property('scale_y', core.serialization.number().optional()),
    pivotX: core.serialization.property('pivot_x', core.serialization.number().optional()),
    pivotY: core.serialization.property('pivot_y', core.serialization.number().optional()),
    skewX: core.serialization.property('skew_x', core.serialization.number().optional()),
    skewY: core.serialization.property('skew_y', core.serialization.number().optional()),
    cropTop: core.serialization.property('crop_top', core.serialization.number().optional()),
    cropRight: core.serialization.property('crop_right', core.serialization.number().optional()),
    cropBottom: core.serialization.property('crop_bottom', core.serialization.number().optional()),
    cropLeft: core.serialization.property('crop_left', core.serialization.number().optional()),
    flipX: core.serialization.property('flip_x', core.serialization.boolean().optional()),
    flipY: core.serialization.property('flip_y', core.serialization.boolean().optional()),
  });
export const canvasPlacementResponse = canvasPlacement;
export const canvasPlacementRequest = canvasPlacement;
