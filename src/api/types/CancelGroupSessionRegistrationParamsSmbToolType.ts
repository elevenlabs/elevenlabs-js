import * as core from '../../core';

export const CancelGroupSessionRegistrationParamsSmbToolType = {
  CancelGroupSessionRegistration: 'cancel_group_session_registration',
} as const;

export type CancelGroupSessionRegistrationParamsSmbToolType =
  (typeof CancelGroupSessionRegistrationParamsSmbToolType)[keyof typeof CancelGroupSessionRegistrationParamsSmbToolType];

export const cancelGroupSessionRegistrationParamsSmbToolType: core.serialization.Schema<
  any,
  CancelGroupSessionRegistrationParamsSmbToolType
> = core.serialization.stringLiteral('cancel_group_session_registration');
