import * as core from '../../core';

export const UserActivityType = {
  UserActivity: 'user_activity',
} as const;

export type UserActivityType = (typeof UserActivityType)[keyof typeof UserActivityType];

export const userActivityType: core.serialization.Schema<any, UserActivityType> =
  core.serialization.stringLiteral('user_activity');
