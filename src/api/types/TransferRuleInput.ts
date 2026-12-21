import * as core from '../../core';
import {
  TransferRuleInputProviderConfigsItem,
  transferRuleInputProviderConfigsItem,
} from './TransferRuleInputProviderConfigsItem';

export interface TransferRuleInput {
  /** At most one transfer configuration per telephony provider. A provider without an entry cannot use this transfer rule. */
  providerConfigs: TransferRuleInputProviderConfigsItem[];
  /** When the agent should pick this transfer. Supports dynamic variables. */
  condition: string;
}
/**
 * zurg schema for the TransferRuleInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferRuleInput: core.serialization.Schema<any, TransferRuleInput> =
  core.serialization.object({
    providerConfigs: core.serialization.property(
      'provider_configs',
      core.serialization.list(core.serialization.lazy(() => transferRuleInputProviderConfigsItem)),
    ),
    condition: core.serialization.string(),
  });
export const transferRuleInputResponse = transferRuleInput;
export const transferRuleInputRequest = transferRuleInput;
