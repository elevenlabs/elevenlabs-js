import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  orderMediaResponseRequest,
  orderMediaResponseResponse,
} from '../../api/types/OrderMediaResponse';
import type { MediaId } from '../../api/types/MediaId';

export const OrderMediaResponse: core.serialization.Schema<
  OrderMediaResponse.Raw,
  ElevenLabs.OrderMediaResponse
> = orderMediaResponseResponse;

export declare namespace OrderMediaResponse {
  export interface Raw {
    media_id: MediaId;
    name: string;
    content_type: string;
    language?: string | null;
    signed_url: string;
  }
}
