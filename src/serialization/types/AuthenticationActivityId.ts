import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { authenticationActivityId } from '../../api/types/AuthenticationActivityId';

export const AuthenticationActivityId: core.serialization.Schema<
  AuthenticationActivityId.Raw,
  ElevenLabs.AuthenticationActivityId
> = authenticationActivityId;

export declare namespace AuthenticationActivityId {
  export type Raw = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 99;
}
