import * as core from '../../core';
import {
  UserVoiceCollectionResponseModel,
  userVoiceCollectionResponseModel,
} from './UserVoiceCollectionResponseModel';

export interface GetUserVoiceCollectionsResponseModel {
  /** The voice collections the caller can access, sorted by title. */
  collections: UserVoiceCollectionResponseModel[];
}
/**
 * zurg schema for the GetUserVoiceCollectionsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getUserVoiceCollectionsResponseModel: core.serialization.Schema<
  any,
  GetUserVoiceCollectionsResponseModel
> = core.serialization.object({
  collections: core.serialization.list(
    core.serialization.lazy(() => userVoiceCollectionResponseModel),
  ),
});
export const getUserVoiceCollectionsResponseModelResponse = getUserVoiceCollectionsResponseModel;
export const getUserVoiceCollectionsResponseModelRequest = getUserVoiceCollectionsResponseModel;
