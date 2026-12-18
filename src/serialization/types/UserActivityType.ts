import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userActivityType } from '../../api/types/UserActivityType';

export const UserActivityType: core.serialization.Schema<
  UserActivityType.Raw,
  ElevenLabs.UserActivityType
> = userActivityType;

export declare namespace UserActivityType {
  export type Raw = 'user_activity';
}
