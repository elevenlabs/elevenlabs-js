import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { cancelGroupSessionRegistrationParamsSmbToolType } from '../../api/types/CancelGroupSessionRegistrationParamsSmbToolType';

export const CancelGroupSessionRegistrationParamsSmbToolType: core.serialization.Schema<
  CancelGroupSessionRegistrationParamsSmbToolType.Raw,
  ElevenLabs.CancelGroupSessionRegistrationParamsSmbToolType
> = cancelGroupSessionRegistrationParamsSmbToolType;

export declare namespace CancelGroupSessionRegistrationParamsSmbToolType {
  export type Raw = 'cancel_group_session_registration';
}
