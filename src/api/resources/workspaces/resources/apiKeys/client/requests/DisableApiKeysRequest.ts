export interface DisableApiKeysRequest {
  /** Must be set to `self` to disable the API key used to authenticate this request. Required as an explicit confirmation to avoid accidentally disabling the wrong key. */
  apiKeyName: string;
}
