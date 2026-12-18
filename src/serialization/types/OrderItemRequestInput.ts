import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  orderItemRequestInputRequest,
  orderItemRequestInputResponse,
} from '../../api/types/OrderItemRequestInput';
import type { DubOrderItemRequest as _DubOrderItemRequest } from './DubOrderItemRequest';
import type { SubtitleOrderItemRequest as _SubtitleOrderItemRequest } from './SubtitleOrderItemRequest';
import type { TranscriptionOrderItemRequest as _TranscriptionOrderItemRequest } from './TranscriptionOrderItemRequest';

export const OrderItemRequestInput: core.serialization.Schema<
  OrderItemRequestInput.Raw,
  ElevenLabs.OrderItemRequestInput
> = orderItemRequestInputResponse;

export declare namespace OrderItemRequestInput {
  export type Raw =
    | OrderItemRequestInput.Dub
    | OrderItemRequestInput.Subtitles
    | OrderItemRequestInput.Transcription;

  export interface Dub extends _DubOrderItemRequest.Raw {
    kind: 'dub';
  }
  export interface Subtitles extends _SubtitleOrderItemRequest.Raw {
    kind: 'subtitles';
  }
  export interface Transcription extends _TranscriptionOrderItemRequest.Raw {
    kind: 'transcription';
  }
}
