import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingMetadataPageResponseModelRequest,
  dubbingMetadataPageResponseModelResponse,
} from '../../api/types/DubbingMetadataPageResponseModel';
import type { DubbingMetadataResponse } from './DubbingMetadataResponse';

export const DubbingMetadataPageResponseModel: core.serialization.Schema<
  DubbingMetadataPageResponseModel.Raw,
  ElevenLabs.DubbingMetadataPageResponseModel
> = dubbingMetadataPageResponseModelResponse;

export declare namespace DubbingMetadataPageResponseModel {
  export interface Raw {
    dubs: DubbingMetadataResponse.Raw[];
    next_cursor: string | null;
    has_more: boolean;
  }
}
