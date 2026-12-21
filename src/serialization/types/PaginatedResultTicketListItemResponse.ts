import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  paginatedResultTicketListItemResponseRequest,
  paginatedResultTicketListItemResponseResponse,
} from '../../api/types/PaginatedResultTicketListItemResponse';
import type { TicketListItemResponse } from './TicketListItemResponse';

export const PaginatedResultTicketListItemResponse: core.serialization.Schema<
  PaginatedResultTicketListItemResponse.Raw,
  ElevenLabs.PaginatedResultTicketListItemResponse
> = paginatedResultTicketListItemResponseResponse;

export declare namespace PaginatedResultTicketListItemResponse {
  export interface Raw {
    results: TicketListItemResponse.Raw[];
    next_cursor: string | null;
    has_more?: boolean | null;
  }
}
