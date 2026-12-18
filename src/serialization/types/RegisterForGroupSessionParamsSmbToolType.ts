import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { registerForGroupSessionParamsSmbToolType } from '../../api/types/RegisterForGroupSessionParamsSmbToolType';

export const RegisterForGroupSessionParamsSmbToolType: core.serialization.Schema<
  RegisterForGroupSessionParamsSmbToolType.Raw,
  ElevenLabs.RegisterForGroupSessionParamsSmbToolType
> = registerForGroupSessionParamsSmbToolType;

export declare namespace RegisterForGroupSessionParamsSmbToolType {
  export type Raw = 'register_for_group_session';
}
