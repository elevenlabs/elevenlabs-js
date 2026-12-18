import { TransferRuleInputProviderConfigsItem } from './TransferRuleInputProviderConfigsItem';

/**
 * At most one transfer configuration per telephony provider. A provider without an entry cannot use this transfer rule.
 */
export type TransferRuleInputProviderConfigs = TransferRuleInputProviderConfigsItem[];
