import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { orderState } from '../../api/types/OrderState';

export const OrderState: core.serialization.Schema<OrderState.Raw, ElevenLabs.OrderState> =
  orderState;

export declare namespace OrderState {
  export type Raw =
    | 'open'
    | 'submitted'
    | 'paid'
    | 'accepted'
    | 'rejected'
    | 'done'
    | 'cancelling'
    | 'cancelled'
    | 'expired'
    | 'merged';
}
