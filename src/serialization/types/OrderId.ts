import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const OrderId: core.serialization.Schema<OrderId.Raw, ElevenLabs.OrderId> =
  core.serialization.string();

export declare namespace OrderId {
  export type Raw = string;
}
