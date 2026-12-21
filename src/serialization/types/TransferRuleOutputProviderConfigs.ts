import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferRuleOutputProviderConfigsItem } from '../../api/types/TransferRuleOutputProviderConfigsItem';
import type { TransferRuleOutputProviderConfigsItem } from './TransferRuleOutputProviderConfigsItem';

export const TransferRuleOutputProviderConfigs: core.serialization.Schema<
  TransferRuleOutputProviderConfigs.Raw,
  ElevenLabs.TransferRuleOutputProviderConfigs
> = core.serialization.list(core.serialization.lazy(() => transferRuleOutputProviderConfigsItem));

export declare namespace TransferRuleOutputProviderConfigs {
  export type Raw = TransferRuleOutputProviderConfigsItem.Raw[];
}
