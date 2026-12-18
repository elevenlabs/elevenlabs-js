import * as core from '../../core';
import { UserTypeId, userTypeId } from './UserTypeId';

/**
 * OCSF User object.

Spec: https://schema.ocsf.io/1.6.0/objects/user
 */
export interface UserModel {
  /** Username */
  name?: string;
  /** Unique user identifier */
  uid?: string;
  /** OCSF User type IDs.

Spec: https://schema.ocsf.io/1.6.0/objects/user */
  typeId?: UserTypeId;
  /** Account type description */
  type?: string;
  /** User email address */
  emailAddr?: string;
  /** Full name of the user */
  fullName?: string;
  /** User's domain */
  domain?: string;
}
/**
 * zurg schema for the UserModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userModel: core.serialization.Schema<any, UserModel> = core.serialization.object({
  name: core.serialization.string().optional(),
  uid: core.serialization.string().optional(),
  typeId: core.serialization.property(
    'type_id',
    core.serialization.lazy(() => userTypeId).optional(),
  ),
  type: core.serialization.string().optional(),
  emailAddr: core.serialization.property('email_addr', core.serialization.string().optional()),
  fullName: core.serialization.property('full_name', core.serialization.string().optional()),
  domain: core.serialization.string().optional(),
});
export const userModelResponse = userModel;
export const userModelRequest = userModel;
