import * as core from '../../core';
import { MaxCreditLimitExtension21, maxCreditLimitExtension21 } from './MaxCreditLimitExtension21';

/**
 * Maximum number of credits that the credit limit can be exceeded by. Managed by the workspace admin. `"unlimited"` means no cap, `0` means usage-based billing is disabled.
 */
export type SubscriptionResponseMaxCreditLimitExtension = number | MaxCreditLimitExtension21;

export const subscriptionResponseMaxCreditLimitExtension: core.serialization.Schema<
  any,
  SubscriptionResponseMaxCreditLimitExtension
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => maxCreditLimitExtension21),
]);
export const subscriptionResponseMaxCreditLimitExtensionResponse =
  subscriptionResponseMaxCreditLimitExtension;
export const subscriptionResponseMaxCreditLimitExtensionRequest =
  subscriptionResponseMaxCreditLimitExtension;
