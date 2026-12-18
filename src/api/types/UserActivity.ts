import * as core from '../../core';
import { UserActivityType, userActivityType } from './UserActivityType';

export interface UserActivity {
  type?: UserActivityType;
}
/**
 * zurg schema for the UserActivity model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userActivity: core.serialization.Schema<any, UserActivity> = core.serialization.object(
  {
    type: core.serialization.lazy(() => userActivityType).optional(),
  },
);
export const userActivityResponse = userActivity;
export const userActivityRequest = userActivity;
