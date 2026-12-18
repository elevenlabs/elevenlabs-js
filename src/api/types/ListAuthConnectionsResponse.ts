import * as core from '../../core';
import {
  ListAuthConnectionsResponseAuthConnectionsItem,
  listAuthConnectionsResponseAuthConnectionsItem,
} from './ListAuthConnectionsResponseAuthConnectionsItem';

export interface ListAuthConnectionsResponse {
  authConnections: ListAuthConnectionsResponseAuthConnectionsItem[];
}
/**
 * zurg schema for the ListAuthConnectionsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listAuthConnectionsResponse: core.serialization.Schema<
  any,
  ListAuthConnectionsResponse
> = core.serialization.object({
  authConnections: core.serialization.property(
    'auth_connections',
    core.serialization.list(
      core.serialization.lazy(() => listAuthConnectionsResponseAuthConnectionsItem),
    ),
  ),
});
export const listAuthConnectionsResponseResponse = listAuthConnectionsResponse;
export const listAuthConnectionsResponseRequest = listAuthConnectionsResponse;
