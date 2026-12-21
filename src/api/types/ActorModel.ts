import * as core from '../../core';
import { UserModel, userModel } from './UserModel';

/**
 * OCSF Actor object - describes the entity that performed the action.

Spec: https://schema.ocsf.io/1.6.0/objects/actor
 */
export interface ActorModel {
  /** OCSF User object.

Spec: https://schema.ocsf.io/1.6.0/objects/user */
  user: UserModel;
  /** Client application or service name */
  appName?: string;
  /** Client application unique identifier */
  appUid?: string;
  /** Session information */
  session?: Record<string, unknown>;
}
/**
 * zurg schema for the ActorModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const actorModel: core.serialization.Schema<any, ActorModel> = core.serialization.object({
  user: core.serialization.lazy(() => userModel),
  appName: core.serialization.property('app_name', core.serialization.string().optional()),
  appUid: core.serialization.property('app_uid', core.serialization.string().optional()),
  session: core.serialization
    .record(core.serialization.string(), core.serialization.unknown())
    .optional(),
});
export const actorModelResponse = actorModel;
export const actorModelRequest = actorModel;
