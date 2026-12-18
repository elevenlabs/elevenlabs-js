import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionCustomerFacingAgentDeactivationReason } from '../../api/types/ReceptionCustomerFacingAgentDeactivationReason';

export const ReceptionCustomerFacingAgentDeactivationReason: core.serialization.Schema<
  ReceptionCustomerFacingAgentDeactivationReason.Raw,
  ElevenLabs.ReceptionCustomerFacingAgentDeactivationReason
> = receptionCustomerFacingAgentDeactivationReason;

export declare namespace ReceptionCustomerFacingAgentDeactivationReason {
  export type Raw = 'tier_downgrade' | 'user';
}
