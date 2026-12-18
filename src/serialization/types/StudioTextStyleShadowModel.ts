import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  studioTextStyleShadowModelRequest,
  studioTextStyleShadowModelResponse,
} from '../../api/types/StudioTextStyleShadowModel';

export const StudioTextStyleShadowModel: core.serialization.Schema<
  StudioTextStyleShadowModel.Raw,
  ElevenLabs.StudioTextStyleShadowModel
> = studioTextStyleShadowModelResponse;

export declare namespace StudioTextStyleShadowModel {
  export interface Raw {
    enabled: boolean;
    color: string;
    opacity: number;
    blur: number;
    offset_x: number;
    offset_y: number;
  }
}
