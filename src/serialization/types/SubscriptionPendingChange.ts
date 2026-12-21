import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subscriptionPendingChangeRequest,
  subscriptionPendingChangeResponse,
} from '../../api/types/SubscriptionPendingChange';
import type { PendingCancellationResponseModel as _PendingCancellationResponseModel } from './PendingCancellationResponseModel';
import type { PendingSubscriptionSwitchResponseModel as _PendingSubscriptionSwitchResponseModel } from './PendingSubscriptionSwitchResponseModel';

export const SubscriptionPendingChange: core.serialization.Schema<
  SubscriptionPendingChange.Raw,
  ElevenLabs.SubscriptionPendingChange
> = subscriptionPendingChangeResponse;

export declare namespace SubscriptionPendingChange {
  export type Raw = SubscriptionPendingChange.Change | SubscriptionPendingChange.Cancellation;

  export interface Change extends _PendingSubscriptionSwitchResponseModel.Raw {
    kind: 'change';
  }
  export interface Cancellation extends _PendingCancellationResponseModel.Raw {
    kind: 'cancellation';
  }
}
