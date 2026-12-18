import * as core from '../../core';
import {
  ListGroupSessionsParamsSmbToolType,
  listGroupSessionsParamsSmbToolType,
} from './ListGroupSessionsParamsSmbToolType';

/**
 * List scheduled group sessions for a group service in a date range.

Group services are scheduled in advance (e.g. yoga classes, workshops) and
callers register against an existing session. Use this for group services;
use ``check_service_availability`` for appointment / rental services.
 */
export interface ListGroupSessionsParams {
  smbToolType?: ListGroupSessionsParamsSmbToolType;
}
/**
 * zurg schema for the ListGroupSessionsParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listGroupSessionsParams: core.serialization.Schema<any, ListGroupSessionsParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => listGroupSessionsParamsSmbToolType).optional(),
    ),
  });
export const listGroupSessionsParamsResponse = listGroupSessionsParams;
export const listGroupSessionsParamsRequest = listGroupSessionsParams;
