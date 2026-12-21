import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionGrantReason } from '../../api/types/ReceptionGrantReason';

export const ReceptionGrantReason: core.serialization.Schema<
  ReceptionGrantReason.Raw,
  ElevenLabs.ReceptionGrantReason
> = receptionGrantReason;

export declare namespace ReceptionGrantReason {
  export type Raw =
    | 'new_subscription'
    | 'renewal'
    | 'tier_change'
    | 'annual_refresh'
    | 'trial'
    | 'admin'
    | 'subscription_ended';
}
