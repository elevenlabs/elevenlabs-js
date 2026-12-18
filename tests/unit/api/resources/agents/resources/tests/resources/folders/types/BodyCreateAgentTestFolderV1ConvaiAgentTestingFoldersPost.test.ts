import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost,
  bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostRequest,
  bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/tests/resources/folders/types/BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost', () => {
  it('round-trips fully populated', () => {
    const value = { name: 'test-value', parentFolderId: 'test-value' } as never;
    const wire = bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentFolderId', () => {
    const value = { name: 'test-value' } as never;
    const wire = bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = { name: 42, parentFolderId: 'test-value' } as unknown;
    expect(() =>
      bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
