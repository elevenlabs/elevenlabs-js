import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionAssetResourceRequest,
  receptionAssetResourceResponse,
} from '../../api/types/ReceptionAssetResource';
import type { ReceptionGroupMembership } from './ReceptionGroupMembership';
import type { WorkingHours } from './WorkingHours';
import type { StrippedStr } from '../../api/types/StrippedStr';
import type { UnixTimestamp } from '../../api/types/UnixTimestamp';

export const ReceptionAssetResource: core.serialization.Schema<
  ReceptionAssetResource.Raw,
  ElevenLabs.ReceptionAssetResource
> = receptionAssetResourceResponse;

export declare namespace ReceptionAssetResource {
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
    id: string;
    created_at_unix?: UnixTimestamp | null;
    updated_at_unix?: UnixTimestamp | null;
  }
}
