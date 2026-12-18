import * as core from '../../core';
import { SeatType, seatType } from './SeatType';

export interface ScimGroupResponseModel {
  scimExternalId?: string;
  displayName: string;
  createdAtUnix?: number;
  updatedAtUnix?: number;
  seatType?: SeatType;
}
/**
 * zurg schema for the ScimGroupResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const scimGroupResponseModel: core.serialization.Schema<any, ScimGroupResponseModel> =
  core.serialization.object({
    scimExternalId: core.serialization.property(
      'scim_external_id',
      core.serialization.string().optional(),
    ),
    displayName: core.serialization.property('display_name', core.serialization.string()),
    createdAtUnix: core.serialization.property(
      'created_at_unix',
      core.serialization.number().optional(),
    ),
    updatedAtUnix: core.serialization.property(
      'updated_at_unix',
      core.serialization.number().optional(),
    ),
    seatType: core.serialization.property(
      'seat_type',
      core.serialization.lazy(() => seatType).optional(),
    ),
  });
export const scimGroupResponseModelResponse = scimGroupResponseModel;
export const scimGroupResponseModelRequest = scimGroupResponseModel;
