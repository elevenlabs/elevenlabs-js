import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingRenderResponseModelRequest,
  dubbingRenderResponseModelResponse,
} from '../../api/types/DubbingRenderResponseModel';

export const DubbingRenderResponseModel: core.serialization.Schema<
  DubbingRenderResponseModel.Raw,
  ElevenLabs.DubbingRenderResponseModel
> = dubbingRenderResponseModelResponse;

export declare namespace DubbingRenderResponseModel {
  export interface Raw {
    version: number;
    render_id: string;
  }
}
