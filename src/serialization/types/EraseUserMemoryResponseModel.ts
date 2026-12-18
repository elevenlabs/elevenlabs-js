import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  eraseUserMemoryResponseModelRequest,
  eraseUserMemoryResponseModelResponse,
} from '../../api/types/EraseUserMemoryResponseModel';

export const EraseUserMemoryResponseModel: core.serialization.Schema<
  EraseUserMemoryResponseModel.Raw,
  ElevenLabs.EraseUserMemoryResponseModel
> = eraseUserMemoryResponseModelResponse;

export declare namespace EraseUserMemoryResponseModel {
  export interface Raw {
    erased_at_unix_secs: number;
    opted_out: boolean;
  }
}
