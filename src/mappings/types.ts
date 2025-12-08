import { NormalizedDataKey, TransformData, TransformMap } from "../types";

type FileFormatKeys = string[];

const ProviderAKeys: FileFormatKeys = [
  "providerId",
  "visits",
  "revenue",
  "date",
];
const ProviderATransformMap: TransformMap = new Map<
  NormalizedDataKey,
  TransformData
>([
  ["providerID", { key: "providerId" }],
  [
    "date",
    {
      key: "date",
      transformFunction: (arg: any) => {
        return new Date(arg as string).toISOString();
      },
    },
  ],
  ["visits", { key: "visits" }],
  ["revenue", { key: "revenue" }],
]);

const ProviderBKeys: FileFormatKeys = ["id", "numVisits", "rev", "ts"];
const ProviderBTransformMap: TransformMap = new Map<
  NormalizedDataKey,
  TransformData
>([
  ["providerID", { key: "id" }],
  [
    "date",
    {
      key: "ts",
      transformFunction: (arg: any) => {
        return new Date((arg as number) * 1000).toISOString();
      },
    },
  ],
  ["visits", { key: "numVisits" }],
  ["revenue", { key: "rev" }],
]);

const ProviderCKeys: FileFormatKeys = ["id", "numVisits", "rev", "datestamp"];
const ProviderCTransformMap: TransformMap = new Map<
  NormalizedDataKey,
  TransformData
>([
  ["providerID", { key: "id" }],
  [
    "date",
    {
      key: "datestamp",
      transformFunction: (arg: any) => {
        return new Date(arg as string).toISOString();
      },
    },
  ],
  ["visits", { key: "numVisits" }],
  ["revenue", { key: "rev" }],
]);

export const KeysToTransformMap: {
  keys: FileFormatKeys;
  transformMap: TransformMap;
}[] = [
  { keys: ProviderAKeys, transformMap: ProviderATransformMap },
  { keys: ProviderBKeys, transformMap: ProviderBTransformMap },
  { keys: ProviderCKeys, transformMap: ProviderCTransformMap },
];
