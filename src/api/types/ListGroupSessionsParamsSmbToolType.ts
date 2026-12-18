import * as core from '../../core';

export const ListGroupSessionsParamsSmbToolType = {
  ListGroupSessions: 'list_group_sessions',
} as const;

export type ListGroupSessionsParamsSmbToolType =
  (typeof ListGroupSessionsParamsSmbToolType)[keyof typeof ListGroupSessionsParamsSmbToolType];

export const listGroupSessionsParamsSmbToolType: core.serialization.Schema<
  any,
  ListGroupSessionsParamsSmbToolType
> = core.serialization.stringLiteral('list_group_sessions');
