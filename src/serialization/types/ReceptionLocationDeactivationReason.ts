import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionLocationDeactivationReason } from '../../api/types/ReceptionLocationDeactivationReason';

export const ReceptionLocationDeactivationReason: core.serialization.Schema<
  ReceptionLocationDeactivationReason.Raw,
  ElevenLabs.ReceptionLocationDeactivationReason
> = receptionLocationDeactivationReason;

export declare namespace ReceptionLocationDeactivationReason {
  export type Raw = 'tier_downgrade' | 'user';
}
