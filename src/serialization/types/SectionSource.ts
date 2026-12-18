import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sectionSourceRequest, sectionSourceResponse } from '../../api/types/SectionSource';
import type { TimeRange } from './TimeRange';

export const SectionSource: core.serialization.Schema<SectionSource.Raw, ElevenLabs.SectionSource> =
  sectionSourceResponse;

export declare namespace SectionSource {
  export interface Raw {
    song_id: string;
    range: TimeRange.Raw;
    negative_ranges?: TimeRange.Raw[] | null;
  }
}
