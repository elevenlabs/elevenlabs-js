import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentMigrationResponseRequest,
  segmentMigrationResponseResponse,
} from '../../api/types/SegmentMigrationResponse';

export const SegmentMigrationResponse: core.serialization.Schema<
  SegmentMigrationResponse.Raw,
  ElevenLabs.SegmentMigrationResponse
> = segmentMigrationResponseResponse;

export declare namespace SegmentMigrationResponse {
  export interface Raw {
    version: number;
  }
}
