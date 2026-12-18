import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listClientsParamsSmbToolType } from '../../api/types/ListClientsParamsSmbToolType';

export const ListClientsParamsSmbToolType: core.serialization.Schema<
  ListClientsParamsSmbToolType.Raw,
  ElevenLabs.ListClientsParamsSmbToolType
> = listClientsParamsSmbToolType;

export declare namespace ListClientsParamsSmbToolType {
  export type Raw = 'list_clients';
}
