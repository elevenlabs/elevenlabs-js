import * as core from '../../core';

export const UpdateGroupSessionSeatsParamsSmbToolType = {
  UpdateGroupSessionSeats: 'update_group_session_seats',
} as const;

export type UpdateGroupSessionSeatsParamsSmbToolType =
  (typeof UpdateGroupSessionSeatsParamsSmbToolType)[keyof typeof UpdateGroupSessionSeatsParamsSmbToolType];

export const updateGroupSessionSeatsParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateGroupSessionSeatsParamsSmbToolType
> = core.serialization.stringLiteral('update_group_session_seats');
