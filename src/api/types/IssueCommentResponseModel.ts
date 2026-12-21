import * as core from '../../core';

export interface IssueCommentResponseModel {
  comment: string;
  createdAtUnixSecs: number;
  ownerUserId?: string;
}
/**
 * zurg schema for the IssueCommentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const issueCommentResponseModel: core.serialization.Schema<any, IssueCommentResponseModel> =
  core.serialization.object({
    comment: core.serialization.string(),
    createdAtUnixSecs: core.serialization.property(
      'created_at_unix_secs',
      core.serialization.number(),
    ),
    ownerUserId: core.serialization.property(
      'owner_user_id',
      core.serialization.string().optional(),
    ),
  });
export const issueCommentResponseModelResponse = issueCommentResponseModel;
export const issueCommentResponseModelRequest = issueCommentResponseModel;
