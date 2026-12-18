import * as core from '../../core';
import { MaxCreditLimitExtension22, maxCreditLimitExtension22 } from './MaxCreditLimitExtension22';

/**
 * Maximum number of credits that the credit limit can be exceeded by. Managed by the workspace admin. `"unlimited"` means no cap, `0` means usage-based billing is disabled.
 */
export type SubscriptionMaxCreditLimitExtension = number | MaxCreditLimitExtension22;

export const subscriptionMaxCreditLimitExtension: core.serialization.Schema<
  any,
  SubscriptionMaxCreditLimitExtension
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => maxCreditLimitExtension22),
]);
export const subscriptionMaxCreditLimitExtensionResponse = subscriptionMaxCreditLimitExtension;
export const subscriptionMaxCreditLimitExtensionRequest = subscriptionMaxCreditLimitExtension;
