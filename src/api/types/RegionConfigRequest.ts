import * as core from '../../core';
import { TwilioRegionId, twilioRegionId } from './TwilioRegionId';
import { TwilioEdgeLocation, twilioEdgeLocation } from './TwilioEdgeLocation';

export interface RegionConfigRequest {
  /** Valid Twilio region IDs. */
  regionId: TwilioRegionId;
  /** Auth Token for this region */
  token: string;
  /** Valid Twilio edge locations. */
  edgeLocation: TwilioEdgeLocation;
}
/**
 * zurg schema for the RegionConfigRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const regionConfigRequest: core.serialization.Schema<any, RegionConfigRequest> =
  core.serialization.object({
    regionId: core.serialization.property(
      'region_id',
      core.serialization.lazy(() => twilioRegionId),
    ),
    token: core.serialization.string(),
    edgeLocation: core.serialization.property(
      'edge_location',
      core.serialization.lazy(() => twilioEdgeLocation),
    ),
  });
export const regionConfigRequestResponse = regionConfigRequest;
export const regionConfigRequestRequest = regionConfigRequest;
