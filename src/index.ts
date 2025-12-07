import { loadFiles } from "./loadFiles";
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

// main();
