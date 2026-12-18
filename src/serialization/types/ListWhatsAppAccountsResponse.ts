import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listWhatsAppAccountsResponseRequest,
  listWhatsAppAccountsResponseResponse,
} from '../../api/types/ListWhatsAppAccountsResponse';
import type { GetWhatsAppAccountResponse } from './GetWhatsAppAccountResponse';

export const ListWhatsAppAccountsResponse: core.serialization.Schema<
  ListWhatsAppAccountsResponse.Raw,
  ElevenLabs.ListWhatsAppAccountsResponse
> = listWhatsAppAccountsResponseResponse;

export declare namespace ListWhatsAppAccountsResponse {
  export interface Raw {
    items: GetWhatsAppAccountResponse.Raw[];
  }
}
