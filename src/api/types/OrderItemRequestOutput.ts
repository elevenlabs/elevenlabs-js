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

export type OrderItemRequestOutput =
  | OrderItemRequestOutput.Dub
  | OrderItemRequestOutput.Subtitles
  | OrderItemRequestOutput.Transcription;

export namespace OrderItemRequestOutput {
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

export const orderItemRequestOutput: core.serialization.Schema<any, OrderItemRequestOutput> =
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
export const orderItemRequestOutputResponse = orderItemRequestOutput;
export const orderItemRequestOutputRequest = orderItemRequestOutput;
