import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listSpeechEnginesResponseRequest,
  listSpeechEnginesResponseResponse,
} from '../../api/types/ListSpeechEnginesResponse';
import type { SpeechEngineSummaryResponse } from './SpeechEngineSummaryResponse';

export const ListSpeechEnginesResponse: core.serialization.Schema<
  ListSpeechEnginesResponse.Raw,
  ElevenLabs.ListSpeechEnginesResponse
> = listSpeechEnginesResponseResponse;

export declare namespace ListSpeechEnginesResponse {
  export interface Raw {
    speech_engines: SpeechEngineSummaryResponse.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
