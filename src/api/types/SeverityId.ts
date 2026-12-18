import * as core from '../../core';

export const severityId: core.serialization.Schema<any, SeverityId> =
  core.serialization.number() as unknown as core.serialization.Schema<any, SeverityId>;

export type SeverityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 99;
