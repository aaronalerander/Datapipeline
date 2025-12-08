import {
  mapRawDataToNormalizedVisitArray,
  determineDataMappingFunctionForFile,
} from "./mappings/mapping";
import { computeProviderMetrics } from "./mappings/metrics";
import {
  TransformMap,
  NormalizedDataKey,
  TransformData,
} from "./mappings/types";
import { NormalizedVisit } from "./types";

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

function testComputeMetrics() {
  console.log("testing compute metrics");

  let data: NormalizedVisit[] = [
    {
      providerID: "A",
      date: "",
      visits: 100,
      revenue: 2000,
    },
    {
      providerID: "A",
      date: "",
      visits: 1,
      revenue: 50,
    },
    {
      providerID: "B",
      date: "",
      visits: 2,
      revenue: 12,
    },
    {
      providerID: "B",
      date: "",
      visits: 3,
      revenue: 5,
    },
  ];

  console.log("data passed in", data);
  let computedMetrics = computeProviderMetrics(data);
  console.log("computed metrics", computedMetrics);
}

function runTests() {
  testMapRawDataToNormalizedVisitArray();
  testDetermineDataMappingFunctionForFile();
  testComputeMetrics();
}

runTests();
