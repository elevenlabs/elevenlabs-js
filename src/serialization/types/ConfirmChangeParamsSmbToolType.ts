import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { confirmChangeParamsSmbToolType } from '../../api/types/ConfirmChangeParamsSmbToolType';

export const ConfirmChangeParamsSmbToolType: core.serialization.Schema<
  ConfirmChangeParamsSmbToolType.Raw,
  ElevenLabs.ConfirmChangeParamsSmbToolType
> = confirmChangeParamsSmbToolType;

export declare namespace ConfirmChangeParamsSmbToolType {
  export type Raw = 'smb_confirm_change';
}
