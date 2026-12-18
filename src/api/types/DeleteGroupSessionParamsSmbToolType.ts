import * as core from '../../core';

export const DeleteGroupSessionParamsSmbToolType = {
  DeleteGroupSession: 'delete_group_session',
} as const;

export type DeleteGroupSessionParamsSmbToolType =
  (typeof DeleteGroupSessionParamsSmbToolType)[keyof typeof DeleteGroupSessionParamsSmbToolType];

export const deleteGroupSessionParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteGroupSessionParamsSmbToolType
> = core.serialization.stringLiteral('delete_group_session');
