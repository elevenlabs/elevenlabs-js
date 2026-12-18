import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listAuthConnectionsResponseRequest,
  listAuthConnectionsResponseResponse,
} from '../../api/types/ListAuthConnectionsResponse';
import type { ListAuthConnectionsResponseAuthConnectionsItem } from './ListAuthConnectionsResponseAuthConnectionsItem';

export const ListAuthConnectionsResponse: core.serialization.Schema<
  ListAuthConnectionsResponse.Raw,
  ElevenLabs.ListAuthConnectionsResponse
> = listAuthConnectionsResponseResponse;

export declare namespace ListAuthConnectionsResponse {
  export interface Raw {
    auth_connections: ListAuthConnectionsResponseAuthConnectionsItem.Raw[];
  }
}
