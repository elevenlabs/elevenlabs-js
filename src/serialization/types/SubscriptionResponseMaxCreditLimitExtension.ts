import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subscriptionResponseMaxCreditLimitExtensionRequest,
  subscriptionResponseMaxCreditLimitExtensionResponse,
} from '../../api/types/SubscriptionResponseMaxCreditLimitExtension';
import type { MaxCreditLimitExtension21 } from './MaxCreditLimitExtension21';

export const SubscriptionResponseMaxCreditLimitExtension: core.serialization.Schema<
  SubscriptionResponseMaxCreditLimitExtension.Raw,
  ElevenLabs.SubscriptionResponseMaxCreditLimitExtension
> = subscriptionResponseMaxCreditLimitExtensionResponse;

export declare namespace SubscriptionResponseMaxCreditLimitExtension {
  export type Raw = number | MaxCreditLimitExtension21.Raw;
}
