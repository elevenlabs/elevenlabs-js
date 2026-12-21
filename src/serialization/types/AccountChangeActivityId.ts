import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { accountChangeActivityId } from '../../api/types/AccountChangeActivityId';

export const AccountChangeActivityId: core.serialization.Schema<
  AccountChangeActivityId.Raw,
  ElevenLabs.AccountChangeActivityId
> = accountChangeActivityId;

export declare namespace AccountChangeActivityId {
  export type Raw = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 99;
}
