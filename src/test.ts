import {
  mapRawDataToNormalizedVisitArray,
  determineDataMappingFunctionForFile,
} from "./mappings/mapping";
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

function testDetermineDataMappingFunctionForFile() {
  console.log("testing determinDataMappingFunctionForFile");

  let data: object[] = [
    { providerId: "A1", visits: 20, revenue: 4000, date: "2024-02-01" },
    { providerId: "A1", visits: 25, revenue: 5000, date: "2024-02-02" },
  ];

  let mappingFunction = determineDataMappingFunctionForFile(data);

  console.log("mappingFunction", mappingFunction);
}

function runTests() {
  testMapRawDataToNormalizedVisitArray();
  testDetermineDataMappingFunctionForFile();
}

runTests();
