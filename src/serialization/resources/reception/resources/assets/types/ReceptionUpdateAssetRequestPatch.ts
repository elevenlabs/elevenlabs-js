import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionUpdateAssetRequestPatchRequest,
  receptionUpdateAssetRequestPatchResponse,
} from '../../../../../../api/resources/reception/resources/assets/types/ReceptionUpdateAssetRequestPatch';
import type { ReceptionGroupMembership } from '../../../../../types/ReceptionGroupMembership';
import type { WorkingHours } from '../../../../../types/WorkingHours';
import type { StrippedStr } from '../../../../../../api/types/StrippedStr';

export const ReceptionUpdateAssetRequestPatch: core.serialization.Schema<
  ReceptionUpdateAssetRequestPatch.Raw,
  ElevenLabs.reception.assets.ReceptionUpdateAssetRequestPatch
> = receptionUpdateAssetRequestPatchResponse as unknown as core.serialization.Schema<
  ReceptionUpdateAssetRequestPatch.Raw,
  ElevenLabs.reception.assets.ReceptionUpdateAssetRequestPatch
>;

export declare namespace ReceptionUpdateAssetRequestPatch {
  export interface Raw {
    groups?: ReceptionGroupMembership.Raw[] | null;
    ungrouped_rank?: number | null;
    name?: StrippedStr | null;
    description?: StrippedStr | null;
    is_active?: boolean | null;
    available_hours?: WorkingHours.Raw | null;
    photo_url?: string | null;
    location_id?: string | null;
    customer_facing_name?: StrippedStr | null;
  }
}
