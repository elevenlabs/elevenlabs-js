import { TransferRuleOutputProviderConfigsItem } from './TransferRuleOutputProviderConfigsItem';

/**
 * At most one transfer configuration per telephony provider. A provider without an entry cannot use this transfer rule.
 */
export type TransferRuleOutputProviderConfigs = TransferRuleOutputProviderConfigsItem[];
