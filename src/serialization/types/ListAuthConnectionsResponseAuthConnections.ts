import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listAuthConnectionsResponseAuthConnectionsItem } from '../../api/types/ListAuthConnectionsResponseAuthConnectionsItem';
import type { ListAuthConnectionsResponseAuthConnectionsItem } from './ListAuthConnectionsResponseAuthConnectionsItem';

export const ListAuthConnectionsResponseAuthConnections: core.serialization.Schema<
  ListAuthConnectionsResponseAuthConnections.Raw,
  ElevenLabs.ListAuthConnectionsResponseAuthConnections
> = core.serialization.list(
  core.serialization.lazy(() => listAuthConnectionsResponseAuthConnectionsItem),
);

export declare namespace ListAuthConnectionsResponseAuthConnections {
  export type Raw = ListAuthConnectionsResponseAuthConnectionsItem.Raw[];
}
