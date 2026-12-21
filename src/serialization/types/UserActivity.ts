import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userActivityRequest, userActivityResponse } from '../../api/types/UserActivity';
import type { UserActivityType } from './UserActivityType';

export const UserActivity: core.serialization.Schema<UserActivity.Raw, ElevenLabs.UserActivity> =
  userActivityResponse;

export declare namespace UserActivity {
  export interface Raw {
    type?: UserActivityType.Raw | null;
  }
}
