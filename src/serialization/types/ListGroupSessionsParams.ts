import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listGroupSessionsParamsRequest,
  listGroupSessionsParamsResponse,
} from '../../api/types/ListGroupSessionsParams';
import type { ListGroupSessionsParamsSmbToolType } from './ListGroupSessionsParamsSmbToolType';

export const ListGroupSessionsParams: core.serialization.Schema<
  ListGroupSessionsParams.Raw,
  ElevenLabs.ListGroupSessionsParams
> = listGroupSessionsParamsResponse;

export declare namespace ListGroupSessionsParams {
  export interface Raw {
    smb_tool_type?: ListGroupSessionsParamsSmbToolType.Raw | null;
  }
}
