import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { cancelGroupSessionForAllParamsSmbToolType } from '../../api/types/CancelGroupSessionForAllParamsSmbToolType';

export const CancelGroupSessionForAllParamsSmbToolType: core.serialization.Schema<
  CancelGroupSessionForAllParamsSmbToolType.Raw,
  ElevenLabs.CancelGroupSessionForAllParamsSmbToolType
> = cancelGroupSessionForAllParamsSmbToolType;

export declare namespace CancelGroupSessionForAllParamsSmbToolType {
  export type Raw = 'cancel_group_session_for_all';
}
