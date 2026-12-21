import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionLocationResponseRequest,
  receptionLocationResponseResponse,
} from '../../api/types/ReceptionLocationResponse';
import type { ReceptionLocationDeactivationReason } from './ReceptionLocationDeactivationReason';
import type { WorkingHours } from './WorkingHours';
import type { StrippedStr } from '../../api/types/StrippedStr';

export const ReceptionLocationResponse: core.serialization.Schema<
  ReceptionLocationResponse.Raw,
  ElevenLabs.ReceptionLocationResponse
> = receptionLocationResponseResponse;

export declare namespace ReceptionLocationResponse {
  export interface Raw {
    name: StrippedStr;
    address?: StrippedStr | null;
    notes?: StrippedStr | null;
    operating_hours?: WorkingHours.Raw | null;
    customer_facing_name?: StrippedStr | null;
    max_concurrent_appointments?: number | null;
    id: string;
    deactivated_at_unix?: number | null;
    deactivation_reason?: ReceptionLocationDeactivationReason.Raw | null;
    is_active?: boolean | null;
  }
}
