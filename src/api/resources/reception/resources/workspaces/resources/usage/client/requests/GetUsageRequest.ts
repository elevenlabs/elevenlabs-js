export interface GetUsageRequest {
  /** Start of the usage window, inclusive */
  startUnix: number;
  /** End of the usage window, exclusive */
  endUnix: number;
}
