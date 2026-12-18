import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  removeOrderItemResponseRequest,
  removeOrderItemResponseResponse,
} from '../../api/types/RemoveOrderItemResponse';

export const RemoveOrderItemResponse: core.serialization.Schema<
  RemoveOrderItemResponse.Raw,
  ElevenLabs.RemoveOrderItemResponse
> = removeOrderItemResponseResponse;

export declare namespace RemoveOrderItemResponse {
  export interface Raw {
    success: boolean;
  }
}
