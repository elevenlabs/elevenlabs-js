import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { pendingSubscriptionSwitchResponseModelKind } from '../../api/types/PendingSubscriptionSwitchResponseModelKind';

export const PendingSubscriptionSwitchResponseModelKind: core.serialization.Schema<
  PendingSubscriptionSwitchResponseModelKind.Raw,
  ElevenLabs.PendingSubscriptionSwitchResponseModelKind
> = pendingSubscriptionSwitchResponseModelKind;

export declare namespace PendingSubscriptionSwitchResponseModelKind {
  export type Raw = 'change';
}
