import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addTurnCommentRequestModelRequest,
  addTurnCommentRequestModelResponse,
} from '../../api/types/AddTurnCommentRequestModel';

export const AddTurnCommentRequestModel: core.serialization.Schema<
  AddTurnCommentRequestModel.Raw,
  ElevenLabs.AddTurnCommentRequestModel
> = addTurnCommentRequestModelResponse;

export declare namespace AddTurnCommentRequestModel {
  export interface Raw {
    turn_index: number;
    comment: string;
  }
}
