import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listClientInteractionsParamsSmbToolType } from '../../api/types/ListClientInteractionsParamsSmbToolType';

export const ListClientInteractionsParamsSmbToolType: core.serialization.Schema<
  ListClientInteractionsParamsSmbToolType.Raw,
  ElevenLabs.ListClientInteractionsParamsSmbToolType
> = listClientInteractionsParamsSmbToolType;

export declare namespace ListClientInteractionsParamsSmbToolType {
  export type Raw = 'list_client_interactions';
}
