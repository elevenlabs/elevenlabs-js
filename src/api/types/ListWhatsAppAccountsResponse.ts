import * as core from '../../core';
import {
  GetWhatsAppAccountResponse,
  getWhatsAppAccountResponse,
} from './GetWhatsAppAccountResponse';

export interface ListWhatsAppAccountsResponse {
  items: GetWhatsAppAccountResponse[];
}
/**
 * zurg schema for the ListWhatsAppAccountsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listWhatsAppAccountsResponse: core.serialization.Schema<
  any,
  ListWhatsAppAccountsResponse
> = core.serialization.object({
  items: core.serialization.list(core.serialization.lazy(() => getWhatsAppAccountResponse)),
});
export const listWhatsAppAccountsResponseResponse = listWhatsAppAccountsResponse;
export const listWhatsAppAccountsResponseRequest = listWhatsAppAccountsResponse;
