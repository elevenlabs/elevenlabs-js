import * as core from '../../core';

export interface ReadLegalTerms {
  terms?: string;
  startDate?: string;
  endDate?: string;
}
/**
 * zurg schema for the ReadLegalTerms model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const readLegalTerms: core.serialization.Schema<any, ReadLegalTerms> =
  core.serialization.object({
    terms: core.serialization.string().optional(),
    startDate: core.serialization.property('start_date', core.serialization.string().optional()),
    endDate: core.serialization.property('end_date', core.serialization.string().optional()),
  });
export const readLegalTermsResponse = readLegalTerms;
export const readLegalTermsRequest = readLegalTerms;
