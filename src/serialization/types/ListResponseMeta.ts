import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listResponseMetaRequest,
  listResponseMetaResponse,
} from '../../api/types/ListResponseMeta';

export const ListResponseMeta: core.serialization.Schema<
  ListResponseMeta.Raw,
  ElevenLabs.ListResponseMeta
> = listResponseMetaResponse;

export declare namespace ListResponseMeta {
  export interface Raw {
    total?: number | null;
    page?: number | null;
    page_size?: number | null;
  }
}
