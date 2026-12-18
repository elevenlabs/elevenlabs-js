import * as core from '../../core';
import {
  TransferRuleOutputProviderConfigsItem,
  transferRuleOutputProviderConfigsItem,
} from './TransferRuleOutputProviderConfigsItem';

export interface TransferRuleOutput {
  /** At most one transfer configuration per telephony provider. A provider without an entry cannot use this transfer rule. */
  providerConfigs: TransferRuleOutputProviderConfigsItem[];
  /** When the agent should pick this transfer. Supports dynamic variables. */
  condition: string;
}
/**
 * zurg schema for the TransferRuleOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferRuleOutput: core.serialization.Schema<any, TransferRuleOutput> =
  core.serialization.object({
    providerConfigs: core.serialization.property(
      'provider_configs',
      core.serialization.list(core.serialization.lazy(() => transferRuleOutputProviderConfigsItem)),
    ),
    condition: core.serialization.string(),
  });
export const transferRuleOutputResponse = transferRuleOutput;
export const transferRuleOutputRequest = transferRuleOutput;
