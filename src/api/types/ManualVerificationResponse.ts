import * as core from '../../core';
import {
  ManualVerificationFileResponse,
  manualVerificationFileResponse,
} from './ManualVerificationFileResponse';

export interface ManualVerificationResponse {
  /** The extra text of the manual verification. */
  extraText: string;
  /** The date of the manual verification in Unix time. */
  requestTimeUnix: number;
  /** The files of the manual verification. */
  files: ManualVerificationFileResponse[];
}
/**
 * zurg schema for the ManualVerificationResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const manualVerificationResponse: core.serialization.Schema<
  any,
  ManualVerificationResponse
> = core.serialization.object({
  extraText: core.serialization.property('extra_text', core.serialization.string()),
  requestTimeUnix: core.serialization.property('request_time_unix', core.serialization.number()),
  files: core.serialization.list(core.serialization.lazy(() => manualVerificationFileResponse)),
});
export const manualVerificationResponseResponse = manualVerificationResponse;
export const manualVerificationResponseRequest = manualVerificationResponse;
