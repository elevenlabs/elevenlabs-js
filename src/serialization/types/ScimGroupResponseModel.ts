import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scimGroupResponseModelRequest,
  scimGroupResponseModelResponse,
} from '../../api/types/ScimGroupResponseModel';
import type { SeatType } from './SeatType';

export const ScimGroupResponseModel: core.serialization.Schema<
  ScimGroupResponseModel.Raw,
  ElevenLabs.ScimGroupResponseModel
> = scimGroupResponseModelResponse;

export declare namespace ScimGroupResponseModel {
  export interface Raw {
    scim_external_id: string | null;
    display_name: string;
    created_at_unix?: number | null;
    updated_at_unix?: number | null;
    seat_type?: SeatType.Raw | null;
  }
}
