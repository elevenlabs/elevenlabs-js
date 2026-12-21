import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateTransferRuleParamsSmbToolType } from '../../api/types/UpdateTransferRuleParamsSmbToolType';

export const UpdateTransferRuleParamsSmbToolType: core.serialization.Schema<
  UpdateTransferRuleParamsSmbToolType.Raw,
  ElevenLabs.UpdateTransferRuleParamsSmbToolType
> = updateTransferRuleParamsSmbToolType;

export declare namespace UpdateTransferRuleParamsSmbToolType {
  export type Raw = 'update_transfer_rule';
}
