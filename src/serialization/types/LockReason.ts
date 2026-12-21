import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { lockReason } from '../../api/types/LockReason';

export const LockReason: core.serialization.Schema<LockReason.Raw, ElevenLabs.LockReason> =
  lockReason;

export declare namespace LockReason {
  export type Raw = 'trial_ended' | 'subscription_downgrade' | 'exposed_publicly' | 'self_disabled';
}
