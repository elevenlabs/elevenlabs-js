import * as core from '../../core';

/**
 * Used to reference an auth connection from the workspace's auth connection store.
 */
export interface AuthConnectionLocator {
  authConnectionId: string;
}
/**
 * zurg schema for the AuthConnectionLocator model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const authConnectionLocator: core.serialization.Schema<any, AuthConnectionLocator> =
  core.serialization.object({
    authConnectionId: core.serialization.property(
      'auth_connection_id',
      core.serialization.string(),
    ),
  });
export const authConnectionLocatorResponse = authConnectionLocator;
export const authConnectionLocatorRequest = authConnectionLocator;
