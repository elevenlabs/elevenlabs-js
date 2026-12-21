import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  paginatedResultTicketTagResponseRequest,
  paginatedResultTicketTagResponseResponse,
} from '../../api/types/PaginatedResultTicketTagResponse';
import type { TicketTagResponse } from './TicketTagResponse';

export const PaginatedResultTicketTagResponse: core.serialization.Schema<
  PaginatedResultTicketTagResponse.Raw,
  ElevenLabs.PaginatedResultTicketTagResponse
> = paginatedResultTicketTagResponseResponse;

export declare namespace PaginatedResultTicketTagResponse {
  export interface Raw {
    results: TicketTagResponse.Raw[];
    next_cursor: string | null;
    has_more?: boolean | null;
  }
}
