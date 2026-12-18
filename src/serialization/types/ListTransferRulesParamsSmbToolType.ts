import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listTransferRulesParamsSmbToolType } from '../../api/types/ListTransferRulesParamsSmbToolType';

export const ListTransferRulesParamsSmbToolType: core.serialization.Schema<
  ListTransferRulesParamsSmbToolType.Raw,
  ElevenLabs.ListTransferRulesParamsSmbToolType
> = listTransferRulesParamsSmbToolType;

export declare namespace ListTransferRulesParamsSmbToolType {
  export type Raw = 'list_transfer_rules';
}
