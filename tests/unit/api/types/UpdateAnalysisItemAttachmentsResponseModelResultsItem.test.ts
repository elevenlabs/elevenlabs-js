import { describe, it, expect } from '@jest/globals';
import {
  updateAnalysisItemAttachmentsResponseModelResultsItem,
  updateAnalysisItemAttachmentsResponseModelResultsItemRequest,
  updateAnalysisItemAttachmentsResponseModelResultsItemResponse,
} from '../../../../src/api/types/UpdateAnalysisItemAttachmentsResponseModelResultsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateAnalysisItemAttachmentsResponseModelResultsItem', () => {
  it('accepts branch: BatchSuccessResponseModelAnalysisItemAttachmentResultData', () => {
    const value = {
      status: 'success',
      data: { agentId: 'test-value', branchId: 'test-value', action: 'attach', changed: true },
    } as never;
    expect(() =>
      updateAnalysisItemAttachmentsResponseModelResultsItemResponse.parseOrThrow(
        updateAnalysisItemAttachmentsResponseModelResultsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: BatchFailureResponseModel', () => {
    const value = {
      status: 'failure',
      errorCode: 1,
      errorStatus: 'test-value',
      errorMessage: 'test-value',
    } as never;
    expect(() =>
      updateAnalysisItemAttachmentsResponseModelResultsItemResponse.parseOrThrow(
        updateAnalysisItemAttachmentsResponseModelResultsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
