import * as core from '../../../../../../../../core';
import { StrippedStr } from '../../../../../../../types/StrippedStr';
import { ReceptionCreateProcedureRequest } from '../client/requests/ReceptionCreateProcedureRequest';

/**
 * Request model for creating a new procedure.
 */
export type { ReceptionCreateProcedureRequest };
/**
 * zurg schema for the ReceptionCreateProcedureRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionCreateProcedureRequest = core.serialization.object({
  name: core.serialization.string(),
  trigger: core.serialization.string(),
  body: core.serialization.string().optional(),
});
export const receptionCreateProcedureRequestResponse = receptionCreateProcedureRequest;
export const receptionCreateProcedureRequestRequest = receptionCreateProcedureRequest;
