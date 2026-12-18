import * as core from '../../core';

export const authenticationActivityId: core.serialization.Schema<any, AuthenticationActivityId> =
  core.serialization.number() as unknown as core.serialization.Schema<
    any,
    AuthenticationActivityId
  >;

export type AuthenticationActivityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 99;
