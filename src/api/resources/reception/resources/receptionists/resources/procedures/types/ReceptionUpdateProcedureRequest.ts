import * as core from '../../../../../../../../core';
import { StrippedStr } from '../../../../../../../types/StrippedStr';
import { ReceptionUpdateProcedureRequest } from '../client/requests/ReceptionUpdateProcedureRequest';

/**
 * Request model for updating an existing procedure.
 */
export type { ReceptionUpdateProcedureRequest };
/**
 * zurg schema for the ReceptionUpdateProcedureRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionUpdateProcedureRequest = core.serialization.object({
  name: core.serialization.string(),
  trigger: core.serialization.string(),
  body: core.serialization.string().optional(),
});
export const receptionUpdateProcedureRequestResponse = receptionUpdateProcedureRequest;
export const receptionUpdateProcedureRequestRequest = receptionUpdateProcedureRequest;
