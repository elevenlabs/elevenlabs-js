import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  issueCommentResponseModelRequest,
  issueCommentResponseModelResponse,
} from '../../api/types/IssueCommentResponseModel';

export const IssueCommentResponseModel: core.serialization.Schema<
  IssueCommentResponseModel.Raw,
  ElevenLabs.IssueCommentResponseModel
> = issueCommentResponseModelResponse;

export declare namespace IssueCommentResponseModel {
  export interface Raw {
    comment: string;
    created_at_unix_secs: number;
    owner_user_id: string | null;
  }
}
