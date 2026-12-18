import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  turnCommentRequestModelRequest,
  turnCommentRequestModelResponse,
} from '../../api/types/TurnCommentRequestModel';

export const TurnCommentRequestModel: core.serialization.Schema<
  TurnCommentRequestModel.Raw,
  ElevenLabs.TurnCommentRequestModel
> = turnCommentRequestModelResponse;

export declare namespace TurnCommentRequestModel {
  export interface Raw {
    turn_index: number;
    comment: string;
  }
}
