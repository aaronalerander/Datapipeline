import { writeFileSync } from "fs";
import { loadFiles } from "./loadFiles";
import {
  determineDataMappingFunctionForFile,
  mapRawDataToNormalizedVisitArray,
} from "./mappings/mapping";
import { computeProviderMetrics } from "./mappings/metrics";
import { NormalizedVisit } from "./types";

function main() {
  let unnormalizedClaimsData = loadFiles();
  let normalizedClaimsData: NormalizedVisit[] = [];

  for (const dataFile of unnormalizedClaimsData) {
    let transformMap = determineDataMappingFunctionForFile(dataFile);
    if (transformMap === null) {
      console.log(
        "Error:Unable to determine data mapping function for file input. Possibly an unsupported data format was provided"
      );
      process.exit(1);
    }

    let normalizedClaims = mapRawDataToNormalizedVisitArray(
      dataFile,
      transformMap
    );

    normalizedClaimsData = normalizedClaimsData.concat(normalizedClaims);
  }

  console.log("normalize ddata", normalizedClaimsData);

  let computedMetrics = computeProviderMetrics(normalizedClaimsData);

  console.log("computedMetrics", computedMetrics);

  writeFileSync("aggregated.json", JSON.stringify(computedMetrics));

  console.log(
    "\nCompleted write to `aggregated.json`, please check file for latest computed metrics!\n"
  );
}

main();
