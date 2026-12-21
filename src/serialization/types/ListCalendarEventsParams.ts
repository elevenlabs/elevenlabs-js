import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listCalendarEventsParamsRequest,
  listCalendarEventsParamsResponse,
} from '../../api/types/ListCalendarEventsParams';
import type { ListCalendarEventsParamsSmbToolType } from './ListCalendarEventsParamsSmbToolType';

export const ListCalendarEventsParams: core.serialization.Schema<
  ListCalendarEventsParams.Raw,
  ElevenLabs.ListCalendarEventsParams
> = listCalendarEventsParamsResponse;

export declare namespace ListCalendarEventsParams {
  export interface Raw {
    smb_tool_type?: ListCalendarEventsParamsSmbToolType.Raw | null;
    include_cancelled?: boolean | null;
  }
}
