import { describe, it, expect } from '@jest/globals';
import {
  bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost,
  bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostRequest,
  bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/tests/types/BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost', () => {
  it('round-trips fully populated', () => {
    const value = { entityIds: ['test-value'], moveTo: 'test-value' } as never;
    const wire =
      bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit moveTo', () => {
    const value = { entityIds: ['test-value'] } as never;
    const wire =
      bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
