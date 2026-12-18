import * as core from '../../core';

export const CancelGroupSessionForAllParamsSmbToolType = {
  CancelGroupSessionForAll: 'cancel_group_session_for_all',
} as const;

export type CancelGroupSessionForAllParamsSmbToolType =
  (typeof CancelGroupSessionForAllParamsSmbToolType)[keyof typeof CancelGroupSessionForAllParamsSmbToolType];

export const cancelGroupSessionForAllParamsSmbToolType: core.serialization.Schema<
  any,
  CancelGroupSessionForAllParamsSmbToolType
> = core.serialization.stringLiteral('cancel_group_session_for_all');
