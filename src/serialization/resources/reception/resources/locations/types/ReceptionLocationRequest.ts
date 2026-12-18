import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionLocationRequestRequest,
  receptionLocationRequestResponse,
} from '../../../../../../api/resources/reception/resources/locations/types/ReceptionLocationRequest';
import type { WorkingHours } from '../../../../../types/WorkingHours';
import type { StrippedStr } from '../../../../../../api/types/StrippedStr';

export const ReceptionLocationRequest: core.serialization.Schema<
  ReceptionLocationRequest.Raw,
  ElevenLabs.reception.locations.ReceptionLocationRequest
> = receptionLocationRequestResponse as unknown as core.serialization.Schema<
  ReceptionLocationRequest.Raw,
  ElevenLabs.reception.locations.ReceptionLocationRequest
>;

export declare namespace ReceptionLocationRequest {
  export interface Raw {
    name: StrippedStr;
    address?: StrippedStr | null;
    notes?: StrippedStr | null;
    operating_hours?: WorkingHours.Raw | null;
    customer_facing_name?: StrippedStr | null;
    max_concurrent_appointments?: number | null;
    is_active?: boolean | null;
  }
}
