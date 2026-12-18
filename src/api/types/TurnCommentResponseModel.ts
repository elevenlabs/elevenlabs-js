import * as core from '../../core';

export interface TurnCommentResponseModel {
  turnIndex: number;
  comment: string;
  createdAtUnixSecs: number;
  ownerUserId?: string;
}
/**
 * zurg schema for the TurnCommentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const turnCommentResponseModel: core.serialization.Schema<any, TurnCommentResponseModel> =
  core.serialization.object({
    turnIndex: core.serialization.property('turn_index', core.serialization.number()),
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
export const turnCommentResponseModelResponse = turnCommentResponseModel;
export const turnCommentResponseModelRequest = turnCommentResponseModel;
