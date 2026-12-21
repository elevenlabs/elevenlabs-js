import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listClientInteractionsParamsRequest,
  listClientInteractionsParamsResponse,
} from '../../api/types/ListClientInteractionsParams';
import type { ListClientInteractionsParamsSmbToolType } from './ListClientInteractionsParamsSmbToolType';

export const ListClientInteractionsParams: core.serialization.Schema<
  ListClientInteractionsParams.Raw,
  ElevenLabs.ListClientInteractionsParams
> = listClientInteractionsParamsResponse;

export declare namespace ListClientInteractionsParams {
  export interface Raw {
    smb_tool_type?: ListClientInteractionsParamsSmbToolType.Raw | null;
  }
}
