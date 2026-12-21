import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createTicketTagRequestRequest,
  createTicketTagRequestResponse,
} from '../../../../../../api/resources/customerSupport/resources/tags/types/CreateTicketTagRequest';

export const CreateTicketTagRequest: core.serialization.Schema<
  CreateTicketTagRequest.Raw,
  ElevenLabs.customerSupport.tags.CreateTicketTagRequest
> = createTicketTagRequestResponse;

export declare namespace CreateTicketTagRequest {
  export interface Raw {
    name: string;
  }
}
