import { loadFiles } from "./loadFiles";
import { KeysToTransformMap } from "./mappings";
import {
  RawDataKey,
  NormalizedDataKey,
  NormalizedVisit,
  TransformMap,
} from "./types";

function main() {
  let claimsData = loadFiles();
  console.log(claimsData);
}

export function mapRawDataToNormalizedVisitArray(
  providerData: object[],
  keysMappings: TransformMap
): NormalizedVisit[] {
  let normalizedVisits: NormalizedVisit[] = [];
  for (const data of providerData) {
    let normalizedVisit: any = {};

    for (const [normalizedDataKey, transformData] of keysMappings) {
      if (transformData.transformFunction !== undefined) {
        (normalizedVisit as any)[normalizedDataKey] =
          transformData.transformFunction((data as any)[transformData.key]);
      } else {
        (normalizedVisit as any)[normalizedDataKey] = (data as any)[
          transformData.key
        ];
      }
    }

    normalizedVisits.push(normalizedVisit as NormalizedVisit);
  }

  return normalizedVisits;
}

export function determineDataMappingFunctionForFile(
  data: object[]
): TransformMap | null {
  if (data.length === 0) {
    return null;
  }

  let firstRow = data[0];
  let firstRowKeys = Object.keys(firstRow as Record<string, unknown>);

  let keysToTransformMap = KeysToTransformMap;

  for (const map of keysToTransformMap) {
    let mapKeys = map.keys;
    if (firstRowKeys.length !== mapKeys.length) {
      continue;
    }
    let allKeysFound = true;
    for (const key of mapKeys) {
      if (firstRowKeys.includes(key) === false) {
        allKeysFound = false;
      }
    }

    if (allKeysFound === true) {
      return map.transformMap;
    }
  }

  return null;
}

// main();
