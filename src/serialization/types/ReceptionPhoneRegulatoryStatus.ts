import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionPhoneRegulatoryStatus } from '../../api/types/ReceptionPhoneRegulatoryStatus';

export const ReceptionPhoneRegulatoryStatus: core.serialization.Schema<
  ReceptionPhoneRegulatoryStatus.Raw,
  ElevenLabs.ReceptionPhoneRegulatoryStatus
> = receptionPhoneRegulatoryStatus;

export declare namespace ReceptionPhoneRegulatoryStatus {
  export type Raw = 'held' | 'approved';
}
