import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  searchHighlightSegmentRequest,
  searchHighlightSegmentResponse,
} from '../../api/types/SearchHighlightSegment';

export const SearchHighlightSegment: core.serialization.Schema<
  SearchHighlightSegment.Raw,
  ElevenLabs.SearchHighlightSegment
> = searchHighlightSegmentResponse;

export declare namespace SearchHighlightSegment {
  export interface Raw {
    value: string;
    is_hit: boolean;
  }
}
