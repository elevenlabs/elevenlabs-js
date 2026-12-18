import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  turnCommentResponseModelRequest,
  turnCommentResponseModelResponse,
} from '../../api/types/TurnCommentResponseModel';

export const TurnCommentResponseModel: core.serialization.Schema<
  TurnCommentResponseModel.Raw,
  ElevenLabs.TurnCommentResponseModel
> = turnCommentResponseModelResponse;

export declare namespace TurnCommentResponseModel {
  export interface Raw {
    turn_index: number;
    comment: string;
    created_at_unix_secs: number;
    owner_user_id: string | null;
  }
}
