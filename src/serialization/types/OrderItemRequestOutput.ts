import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  orderItemRequestOutputRequest,
  orderItemRequestOutputResponse,
} from '../../api/types/OrderItemRequestOutput';
import type { DubOrderItemRequest as _DubOrderItemRequest } from './DubOrderItemRequest';
import type { SubtitleOrderItemRequest as _SubtitleOrderItemRequest } from './SubtitleOrderItemRequest';
import type { TranscriptionOrderItemRequest as _TranscriptionOrderItemRequest } from './TranscriptionOrderItemRequest';

export const OrderItemRequestOutput: core.serialization.Schema<
  OrderItemRequestOutput.Raw,
  ElevenLabs.OrderItemRequestOutput
> = orderItemRequestOutputResponse;

export declare namespace OrderItemRequestOutput {
  export type Raw =
    | OrderItemRequestOutput.Dub
    | OrderItemRequestOutput.Subtitles
    | OrderItemRequestOutput.Transcription;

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
