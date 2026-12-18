import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  paginatedResultTicketRequesterResponseRequest,
  paginatedResultTicketRequesterResponseResponse,
} from '../../api/types/PaginatedResultTicketRequesterResponse';
import type { TicketRequesterResponse } from './TicketRequesterResponse';

export const PaginatedResultTicketRequesterResponse: core.serialization.Schema<
  PaginatedResultTicketRequesterResponse.Raw,
  ElevenLabs.PaginatedResultTicketRequesterResponse
> = paginatedResultTicketRequesterResponseResponse;

export declare namespace PaginatedResultTicketRequesterResponse {
  export interface Raw {
    results: TicketRequesterResponse.Raw[];
    next_cursor: string | null;
    has_more?: boolean | null;
  }
}
