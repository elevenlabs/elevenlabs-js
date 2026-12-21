import { describe, it, expect } from '@jest/globals';
import {
  getTestInvocationsPageResponseModel,
  getTestInvocationsPageResponseModelRequest,
  getTestInvocationsPageResponseModelResponse,
} from '../../../../src/api/types/GetTestInvocationsPageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetTestInvocationsPageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
          id: 'test-value',
          name: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionId: 'test-value',
          ranAgainstDraft: true,
          runsDivergedFromVersion: true,
          createdAtUnixSecs: 1,
          testRunCount: 1,
          passedCount: 1,
          failedCount: 1,
          pendingCount: 1,
          cancelledCount: 1,
          title: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          repeatCount: 1,
          cancelled: true,
          creditsUsed: 1,
          totalPrice: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getTestInvocationsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getTestInvocationsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit meta', () => {
    const value = {
      results: [
        {
          id: 'test-value',
          name: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionId: 'test-value',
          ranAgainstDraft: true,
          runsDivergedFromVersion: true,
          createdAtUnixSecs: 1,
          testRunCount: 1,
          passedCount: 1,
          failedCount: 1,
          pendingCount: 1,
          cancelledCount: 1,
          title: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          repeatCount: 1,
          cancelled: true,
          creditsUsed: 1,
          totalPrice: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getTestInvocationsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getTestInvocationsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      meta: { total: 1, page: 1, pageSize: 1 },
      results: [
        {
          id: 'test-value',
          name: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          versionId: 'test-value',
          ranAgainstDraft: true,
          runsDivergedFromVersion: true,
          createdAtUnixSecs: 1,
          testRunCount: 1,
          passedCount: 1,
          failedCount: 1,
          pendingCount: 1,
          cancelledCount: 1,
          title: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          repeatCount: 1,
          cancelled: true,
          creditsUsed: 1,
          totalPrice: 1,
        },
      ],
      hasMore: true,
    } as never;
    const wire = getTestInvocationsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getTestInvocationsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
