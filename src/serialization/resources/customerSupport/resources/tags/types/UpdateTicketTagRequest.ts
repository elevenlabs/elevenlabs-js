import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  updateTicketTagRequestRequest,
  updateTicketTagRequestResponse,
} from '../../../../../../api/resources/customerSupport/resources/tags/types/UpdateTicketTagRequest';

export const UpdateTicketTagRequest: core.serialization.Schema<
  UpdateTicketTagRequest.Raw,
  ElevenLabs.customerSupport.tags.UpdateTicketTagRequest
> = updateTicketTagRequestResponse;

export declare namespace UpdateTicketTagRequest {
  export interface Raw {
    name?: string | null;
    archived?: boolean | null;
  }
}
