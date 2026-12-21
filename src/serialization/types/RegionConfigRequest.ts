import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  regionConfigRequestRequest,
  regionConfigRequestResponse,
} from '../../api/types/RegionConfigRequest';
import type { TwilioEdgeLocation } from './TwilioEdgeLocation';
import type { TwilioRegionId } from './TwilioRegionId';

export const RegionConfigRequest: core.serialization.Schema<
  RegionConfigRequest.Raw,
  ElevenLabs.RegionConfigRequest
> = regionConfigRequestResponse;

export declare namespace RegionConfigRequest {
  export interface Raw {
    region_id: TwilioRegionId.Raw;
    token: string;
    edge_location: TwilioEdgeLocation.Raw;
  }
}
