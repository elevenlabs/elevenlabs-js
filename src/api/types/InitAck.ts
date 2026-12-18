import * as core from '../../core';
import { InitAckType, initAckType } from './InitAckType';
import { InitAckAuthScheme, initAckAuthScheme } from './InitAckAuthScheme';

export interface InitAck {
  type: 'init_ack';
  /** Authentication scheme the Speech Engine server used to verify the inbound WebSocket upgrade ('ml-dsa-44', 'hs256', or 'none'). */
  authScheme: InitAckAuthScheme;
  /** Optional name of the SDK or integration hosting the Speech Engine server. */
  sdkName?: string;
  /** Optional version of the SDK hosting the Speech Engine server. */
  sdkVersion?: string;
}
/**
 * zurg schema for the InitAck model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const initAck: core.serialization.Schema<any, InitAck> = core.serialization.object({
  authScheme: core.serialization.property(
    'auth_scheme',
    core.serialization.lazy(() => initAckAuthScheme),
  ),
  sdkName: core.serialization.property('sdk_name', core.serialization.string().optional()),
  sdkVersion: core.serialization.property('sdk_version', core.serialization.string().optional()),
}) as unknown as core.serialization.Schema<any, InitAck>;
export const initAckResponse = initAck;
export const initAckRequest = initAck;
