export interface NormalizedVisit {
  providerID: string;
  date: string; // ISO format
  visits: number;
  revenue: number;
}

export type RawDataKey = string;
export type NormalizedDataKey = string;

export type TransformData = {
  key: RawDataKey;
  transformFunction?: (arg: any) => {};
};

export type TransformMap = Map<NormalizedDataKey, TransformData>;
