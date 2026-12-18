import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listProceduresResponseModelRequest,
  listProceduresResponseModelResponse,
} from '../../api/types/ListProceduresResponseModel';
import type { ProcedureListItemResponseModel } from './ProcedureListItemResponseModel';

export const ListProceduresResponseModel: core.serialization.Schema<
  ListProceduresResponseModel.Raw,
  ElevenLabs.ListProceduresResponseModel
> = listProceduresResponseModelResponse;

export declare namespace ListProceduresResponseModel {
  export interface Raw {
    procedures: ProcedureListItemResponseModel.Raw[];
  }
}
