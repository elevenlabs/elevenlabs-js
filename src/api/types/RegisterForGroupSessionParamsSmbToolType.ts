import * as core from '../../core';

export const RegisterForGroupSessionParamsSmbToolType = {
  RegisterForGroupSession: 'register_for_group_session',
} as const;

export type RegisterForGroupSessionParamsSmbToolType =
  (typeof RegisterForGroupSessionParamsSmbToolType)[keyof typeof RegisterForGroupSessionParamsSmbToolType];

export const registerForGroupSessionParamsSmbToolType: core.serialization.Schema<
  any,
  RegisterForGroupSessionParamsSmbToolType
> = core.serialization.stringLiteral('register_for_group_session');
