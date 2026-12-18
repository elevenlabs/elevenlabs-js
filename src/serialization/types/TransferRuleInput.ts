import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferRuleInputRequest,
  transferRuleInputResponse,
} from '../../api/types/TransferRuleInput';
import type { TransferRuleInputProviderConfigsItem } from './TransferRuleInputProviderConfigsItem';

export const TransferRuleInput: core.serialization.Schema<
  TransferRuleInput.Raw,
  ElevenLabs.TransferRuleInput
> = transferRuleInputResponse;

export declare namespace TransferRuleInput {
  export interface Raw {
    provider_configs: TransferRuleInputProviderConfigsItem.Raw[];
    condition: string;
  }
}
