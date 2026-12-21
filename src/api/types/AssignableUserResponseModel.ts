import * as core from '../../core';

export interface AssignableUserResponseModel {
  userId: string;
  email: string;
  firstName?: string;
  isServiceAccount: boolean;
  /** Whether this workspace member currently has at least viewer access to the agent. Members without access are still returned so they can be surfaced (e.g. grayed out) and granted access before being assigned. */
  hasAccess: boolean;
}
/**
 * zurg schema for the AssignableUserResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const assignableUserResponseModel: core.serialization.Schema<
  any,
  AssignableUserResponseModel
> = core.serialization.object({
  userId: core.serialization.property('user_id', core.serialization.string()),
  email: core.serialization.string(),
  firstName: core.serialization.property('first_name', core.serialization.string().optional()),
  isServiceAccount: core.serialization.property('is_service_account', core.serialization.boolean()),
  hasAccess: core.serialization.property('has_access', core.serialization.boolean()),
});
export const assignableUserResponseModelResponse = assignableUserResponseModel;
export const assignableUserResponseModelRequest = assignableUserResponseModel;
