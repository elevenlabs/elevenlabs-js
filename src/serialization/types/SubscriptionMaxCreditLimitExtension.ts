import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subscriptionMaxCreditLimitExtensionRequest,
  subscriptionMaxCreditLimitExtensionResponse,
} from '../../api/types/SubscriptionMaxCreditLimitExtension';
import type { MaxCreditLimitExtension22 } from './MaxCreditLimitExtension22';

export const SubscriptionMaxCreditLimitExtension: core.serialization.Schema<
  SubscriptionMaxCreditLimitExtension.Raw,
  ElevenLabs.SubscriptionMaxCreditLimitExtension
> = subscriptionMaxCreditLimitExtensionResponse;

export declare namespace SubscriptionMaxCreditLimitExtension {
  export type Raw = number | MaxCreditLimitExtension22.Raw;
}
