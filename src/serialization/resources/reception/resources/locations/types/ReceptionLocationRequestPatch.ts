import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionLocationRequestPatchRequest,
  receptionLocationRequestPatchResponse,
} from '../../../../../../api/resources/reception/resources/locations/types/ReceptionLocationRequestPatch';
import type { WorkingHours } from '../../../../../types/WorkingHours';
import type { StrippedStr } from '../../../../../../api/types/StrippedStr';

export const ReceptionLocationRequestPatch: core.serialization.Schema<
  ReceptionLocationRequestPatch.Raw,
  ElevenLabs.reception.locations.ReceptionLocationRequestPatch
> = receptionLocationRequestPatchResponse as unknown as core.serialization.Schema<
  ReceptionLocationRequestPatch.Raw,
  ElevenLabs.reception.locations.ReceptionLocationRequestPatch
>;

export declare namespace ReceptionLocationRequestPatch {
  export interface Raw {
    name?: StrippedStr | null;
    address?: StrippedStr | null;
    notes?: StrippedStr | null;
    operating_hours?: WorkingHours.Raw | null;
    customer_facing_name?: StrippedStr | null;
    max_concurrent_appointments?: number | null;
    is_active?: boolean | null;
  }
}
