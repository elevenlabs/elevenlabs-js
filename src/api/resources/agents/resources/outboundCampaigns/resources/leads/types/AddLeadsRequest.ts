import * as core from '../../../../../../../../core';
import {
  SubmitCampaignRecipient,
  submitCampaignRecipient,
} from '../../../../../../../types/SubmitCampaignRecipient';

export interface AddLeadsRequest {
  /** Who to add. A recipient whose `id` the campaign already has is skipped, so retrying a request with ids is safe. Recipients without an `id` are always added. */
  recipients: SubmitCampaignRecipient[];
}
/**
 * zurg schema for the AddLeadsRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addLeadsRequest: core.serialization.Schema<any, AddLeadsRequest> =
  core.serialization.object({
    recipients: core.serialization.list(core.serialization.lazy(() => submitCampaignRecipient)),
  });
export const addLeadsRequestResponse = addLeadsRequest;
export const addLeadsRequestRequest = addLeadsRequest;
