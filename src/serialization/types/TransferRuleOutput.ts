import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferRuleOutputRequest,
  transferRuleOutputResponse,
} from '../../api/types/TransferRuleOutput';
import type { TransferRuleOutputProviderConfigsItem } from './TransferRuleOutputProviderConfigsItem';

export const TransferRuleOutput: core.serialization.Schema<
  TransferRuleOutput.Raw,
  ElevenLabs.TransferRuleOutput
> = transferRuleOutputResponse;

export declare namespace TransferRuleOutput {
  export interface Raw {
    provider_configs: TransferRuleOutputProviderConfigsItem.Raw[];
    condition: string;
  }
}
