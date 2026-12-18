import * as core from '../../core';
import {
  DubOrderItemRequest as _DubOrderItemRequest,
  dubOrderItemRequest,
} from './DubOrderItemRequest';
import {
  SubtitleOrderItemRequest as _SubtitleOrderItemRequest,
  subtitleOrderItemRequest,
} from './SubtitleOrderItemRequest';
import {
  TranscriptionOrderItemRequest as _TranscriptionOrderItemRequest,
  transcriptionOrderItemRequest,
} from './TranscriptionOrderItemRequest';

export type OrderItemRequestInput =
  | OrderItemRequestInput.Dub
  | OrderItemRequestInput.Subtitles
  | OrderItemRequestInput.Transcription;

export namespace OrderItemRequestInput {
  export interface Dub extends _DubOrderItemRequest {
    kind: 'dub';
  }
  export interface Subtitles extends _SubtitleOrderItemRequest {
    kind: 'subtitles';
  }
  export interface Transcription extends _TranscriptionOrderItemRequest {
    kind: 'transcription';
  }
}

export const orderItemRequestInput: core.serialization.Schema<any, OrderItemRequestInput> =
  core.serialization.union(core.serialization.discriminant('kind', 'kind'), {
    dub: core.serialization.lazyObject(
      () => dubOrderItemRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    subtitles: core.serialization.lazyObject(
      () => subtitleOrderItemRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    transcription: core.serialization.lazyObject(
      () => transcriptionOrderItemRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const orderItemRequestInputResponse = orderItemRequestInput;
export const orderItemRequestInputRequest = orderItemRequestInput;
