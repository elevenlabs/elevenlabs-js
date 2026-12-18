import { describe, it, expect } from '@jest/globals';
import {
  promptAgentApiModelOutputBackupLlmConfig,
  promptAgentApiModelOutputBackupLlmConfigRequest,
  promptAgentApiModelOutputBackupLlmConfigResponse,
} from '../../../../src/api/types/PromptAgentApiModelOutputBackupLlmConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PromptAgentApiModelOutputBackupLlmConfig', () => {
  it('accepts branch: BackupLlmDefault', () => {
    const value = { preference: 'default' } as never;
    expect(() =>
      promptAgentApiModelOutputBackupLlmConfigResponse.parseOrThrow(
        promptAgentApiModelOutputBackupLlmConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: BackupLlmDisabled', () => {
    const value = { preference: 'disabled' } as never;
    expect(() =>
      promptAgentApiModelOutputBackupLlmConfigResponse.parseOrThrow(
        promptAgentApiModelOutputBackupLlmConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: BackupLlmOverride', () => {
    const value = { preference: 'override', order: ['gpt-4o-mini'] } as never;
    expect(() =>
      promptAgentApiModelOutputBackupLlmConfigResponse.parseOrThrow(
        promptAgentApiModelOutputBackupLlmConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
