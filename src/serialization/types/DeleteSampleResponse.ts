import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteSampleResponseRequest,
  deleteSampleResponseResponse,
} from '../../api/types/DeleteSampleResponse';

export const DeleteSampleResponse: core.serialization.Schema<
  DeleteSampleResponse.Raw,
  ElevenLabs.DeleteSampleResponse
> = deleteSampleResponseResponse;

export declare namespace DeleteSampleResponse {
  export interface Raw {
    status: string;
  }
}
