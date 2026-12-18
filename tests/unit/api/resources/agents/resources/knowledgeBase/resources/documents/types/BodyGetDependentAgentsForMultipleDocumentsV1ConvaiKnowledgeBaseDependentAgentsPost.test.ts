import { describe, it, expect } from '@jest/globals';
import {
  bodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost,
  getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostRequest,
  getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/types/BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost', () => {
  it('round-trips fully populated', () => {
    const value = { documentIds: ['test-value'] } as never;
    const wire =
      getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
