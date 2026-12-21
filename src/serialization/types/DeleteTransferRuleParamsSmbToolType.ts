import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteTransferRuleParamsSmbToolType } from '../../api/types/DeleteTransferRuleParamsSmbToolType';

export const DeleteTransferRuleParamsSmbToolType: core.serialization.Schema<
  DeleteTransferRuleParamsSmbToolType.Raw,
  ElevenLabs.DeleteTransferRuleParamsSmbToolType
> = deleteTransferRuleParamsSmbToolType;

export declare namespace DeleteTransferRuleParamsSmbToolType {
  export type Raw = 'delete_transfer_rule';
}
