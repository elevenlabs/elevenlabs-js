import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  paginatedResultTicketSlaPolicyResponseRequest,
  paginatedResultTicketSlaPolicyResponseResponse,
} from '../../api/types/PaginatedResultTicketSlaPolicyResponse';
import type { TicketSlaPolicyResponse } from './TicketSlaPolicyResponse';

export const PaginatedResultTicketSlaPolicyResponse: core.serialization.Schema<
  PaginatedResultTicketSlaPolicyResponse.Raw,
  ElevenLabs.PaginatedResultTicketSlaPolicyResponse
> = paginatedResultTicketSlaPolicyResponseResponse;

export declare namespace PaginatedResultTicketSlaPolicyResponse {
  export interface Raw {
    results: TicketSlaPolicyResponse.Raw[];
    next_cursor: string | null;
    has_more?: boolean | null;
  }
}
