import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  studioTextStyleOutlineModelRequest,
  studioTextStyleOutlineModelResponse,
} from '../../api/types/StudioTextStyleOutlineModel';

export const StudioTextStyleOutlineModel: core.serialization.Schema<
  StudioTextStyleOutlineModel.Raw,
  ElevenLabs.StudioTextStyleOutlineModel
> = studioTextStyleOutlineModelResponse;

export declare namespace StudioTextStyleOutlineModel {
  export interface Raw {
    enabled: boolean;
    color: string;
    opacity: number;
    width: number;
  }
}
