export type RawDataKey = string;
export type NormalizedDataKey = string;

export type TransformData = {
  key: RawDataKey;
  transformFunction?: (arg: any) => {};
};

export type TransformMap = Map<NormalizedDataKey, TransformData>;
