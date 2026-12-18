import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionCreateAssetRequestRequest,
  receptionCreateAssetRequestResponse,
} from '../../../../../../api/resources/reception/resources/assets/types/ReceptionCreateAssetRequest';
import type { ReceptionGroupMembership } from '../../../../../types/ReceptionGroupMembership';
import type { WorkingHours } from '../../../../../types/WorkingHours';
import type { StrippedStr } from '../../../../../../api/types/StrippedStr';

export const ReceptionCreateAssetRequest: core.serialization.Schema<
  ReceptionCreateAssetRequest.Raw,
  ElevenLabs.reception.assets.ReceptionCreateAssetRequest
> = receptionCreateAssetRequestResponse as unknown as core.serialization.Schema<
  ReceptionCreateAssetRequest.Raw,
  ElevenLabs.reception.assets.ReceptionCreateAssetRequest
>;

export declare namespace ReceptionCreateAssetRequest {
  export interface Raw {
    groups?: ReceptionGroupMembership.Raw[] | null;
    ungrouped_rank?: number | null;
    name: StrippedStr;
    description?: StrippedStr | null;
    is_active?: boolean | null;
    available_hours?: WorkingHours.Raw | null;
    photo_url?: string | null;
    location_id?: string | null;
    customer_facing_name?: StrippedStr | null;
  }
}
