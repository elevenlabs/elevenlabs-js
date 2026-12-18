import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { transferRuleInputProviderConfigsItem } from '../../api/types/TransferRuleInputProviderConfigsItem';
import type { TransferRuleInputProviderConfigsItem } from './TransferRuleInputProviderConfigsItem';

export const TransferRuleInputProviderConfigs: core.serialization.Schema<
  TransferRuleInputProviderConfigs.Raw,
  ElevenLabs.TransferRuleInputProviderConfigs
> = core.serialization.list(core.serialization.lazy(() => transferRuleInputProviderConfigsItem));

export declare namespace TransferRuleInputProviderConfigs {
  export type Raw = TransferRuleInputProviderConfigsItem.Raw[];
}
