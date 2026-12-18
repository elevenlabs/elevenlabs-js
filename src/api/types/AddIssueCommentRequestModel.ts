import * as core from '../../core';

export interface AddIssueCommentRequestModel {
  /** A comment discussing how to resolve the agent issue. */
  comment: string;
}
/**
 * zurg schema for the AddIssueCommentRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addIssueCommentRequestModel: core.serialization.Schema<
  any,
  AddIssueCommentRequestModel
> = core.serialization.object({
  comment: core.serialization.string(),
});
export const addIssueCommentRequestModelResponse = addIssueCommentRequestModel;
export const addIssueCommentRequestModelRequest = addIssueCommentRequestModel;
