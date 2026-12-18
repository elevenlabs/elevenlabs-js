import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addIssueCommentRequestModelRequest,
  addIssueCommentRequestModelResponse,
} from '../../api/types/AddIssueCommentRequestModel';

export const AddIssueCommentRequestModel: core.serialization.Schema<
  AddIssueCommentRequestModel.Raw,
  ElevenLabs.AddIssueCommentRequestModel
> = addIssueCommentRequestModelResponse;

export declare namespace AddIssueCommentRequestModel {
  export interface Raw {
    comment: string;
  }
}
