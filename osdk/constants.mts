export const REPO_FULL_NAME = "cloud-itonami/app-itonami-inochi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-inochi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.inochilivingworldorgan" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiInochi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Inochi Living-World Organ" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Inochi organ that mirrors species, ecosystems, biomes, and ecological pressures into append-only Kotoba datoms and routes aggregate findings toward restoration." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/inochi-living-world-organ-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SpeciesObservation": "observationId",
  "EcosystemBiome": "biomeId",
  "EcologicalPressure": "pressureId",
  "RestorationProposal": "proposalId",
  "KotobaDatom": "datomId",
  "SystemicPressureSignal": "signalId"
} as const;
export const ACTION_BINDINGS = {
  "emit-species-observation": {
    "objectType": "SpeciesObservation",
    "primaryKey": "observationId"
  },
  "register-ecosystem-biome": {
    "objectType": "EcosystemBiome",
    "primaryKey": "biomeId"
  },
  "detect-ecological-pressure": {
    "objectType": "EcologicalPressure",
    "primaryKey": "pressureId"
  },
  "submit-restoration-proposal": {
    "objectType": "RestorationProposal",
    "primaryKey": "proposalId"
  },
  "compute-systemic-pressure-signal": {
    "objectType": "SystemicPressureSignal",
    "primaryKey": "signalId"
  },
  "emit-kotoba-datom": {
    "objectType": "KotobaDatom",
    "primaryKey": "datomId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
