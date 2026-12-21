import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createTransferRuleParamsSmbToolType } from '../../api/types/CreateTransferRuleParamsSmbToolType';

export const CreateTransferRuleParamsSmbToolType: core.serialization.Schema<
  CreateTransferRuleParamsSmbToolType.Raw,
  ElevenLabs.CreateTransferRuleParamsSmbToolType
> = createTransferRuleParamsSmbToolType;

export declare namespace CreateTransferRuleParamsSmbToolType {
  export type Raw = 'create_transfer_rule';
}
