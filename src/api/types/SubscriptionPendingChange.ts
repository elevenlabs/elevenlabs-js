import * as core from '../../core';
import {
  PendingSubscriptionSwitchResponseModel as _PendingSubscriptionSwitchResponseModel,
  pendingSubscriptionSwitchResponseModel,
} from './PendingSubscriptionSwitchResponseModel';
import {
  PendingCancellationResponseModel as _PendingCancellationResponseModel,
  pendingCancellationResponseModel,
} from './PendingCancellationResponseModel';

/**
 * The pending change for the user.
 */
export type SubscriptionPendingChange =
  | SubscriptionPendingChange.Change
  | SubscriptionPendingChange.Cancellation;

export namespace SubscriptionPendingChange {
  export interface Change extends _PendingSubscriptionSwitchResponseModel {
    kind: 'change';
  }
  export interface Cancellation extends _PendingCancellationResponseModel {
    kind: 'cancellation';
  }
}

export const subscriptionPendingChange: core.serialization.Schema<any, SubscriptionPendingChange> =
  core.serialization.union(core.serialization.discriminant('kind', 'kind'), {
    change: core.serialization.lazyObject(
      () =>
        pendingSubscriptionSwitchResponseModel as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    cancellation: core.serialization.lazyObject(
      () =>
        pendingCancellationResponseModel as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const subscriptionPendingChangeResponse = subscriptionPendingChange;
export const subscriptionPendingChangeRequest = subscriptionPendingChange;
