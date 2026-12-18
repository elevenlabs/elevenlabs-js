import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionPhoneAssignmentDeactivationReason } from '../../api/types/ReceptionPhoneAssignmentDeactivationReason';

export const ReceptionPhoneAssignmentDeactivationReason: core.serialization.Schema<
  ReceptionPhoneAssignmentDeactivationReason.Raw,
  ElevenLabs.ReceptionPhoneAssignmentDeactivationReason
> = receptionPhoneAssignmentDeactivationReason;

export declare namespace ReceptionPhoneAssignmentDeactivationReason {
  export type Raw = 'tier_downgrade' | 'no_entitlement' | 'user';
}
