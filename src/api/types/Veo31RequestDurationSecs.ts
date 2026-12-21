import * as core from '../../core';

export const veo31RequestDurationSecs: core.serialization.Schema<any, Veo31RequestDurationSecs> =
  core.serialization.number() as unknown as core.serialization.Schema<
    any,
    Veo31RequestDurationSecs
  >;

export type Veo31RequestDurationSecs = 4 | 6 | 8;
