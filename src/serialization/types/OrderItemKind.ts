import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { orderItemKind } from '../../api/types/OrderItemKind';

export const OrderItemKind: core.serialization.Schema<OrderItemKind.Raw, ElevenLabs.OrderItemKind> =
  orderItemKind;

export declare namespace OrderItemKind {
  export type Raw = 'dub' | 'subtitles' | 'transcription';
}
