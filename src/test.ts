import { mapRawDataToNormalizedVisitArray } from ".";
import {
  NormalizedDataKey,
  RawDataKey,
  TransformData,
  TransformMap,
} from "./types";

function testMapRawDataToNormalizedVisitArray() {
  console.log("testing testMapToNormalizedVisitArray");

  let data: object[] = [
    { id: "B1", numVisits: 10, rev: 2000, ts: 1706918400 },
    { id: "B1", numVisits: 30, rev: 2000, ts: 1706918500 },
  ];

  console.log("data before", data);

  let mapping: TransformMap = new Map<NormalizedDataKey, TransformData>([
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

  let normalizedData = mapRawDataToNormalizedVisitArray(data, mapping);

  console.log("normalized data", normalizedData);
}

function runTests() {
  testMapRawDataToNormalizedVisitArray();
}

runTests();
