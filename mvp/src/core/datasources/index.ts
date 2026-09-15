import { DataSource } from "./types";
import { MongoAdapter } from "./mongo.adapter";
import { TrayAdapter } from "./tray.adapter";

let dataSourceInstance: DataSource | null = null;

export function getDataSource(): DataSource {
  if (dataSourceInstance) {
    return dataSourceInstance;
  }

  const source = process.env.DATA_SOURCE || "mongo";

  switch (source.toLowerCase()) {
    case "tray":
      dataSourceInstance = new TrayAdapter();
      console.log("[DataSource] Usando Tray Commerce API");
      break;
    case "mongo":
    default:
      dataSourceInstance = new MongoAdapter();
      console.log("[DataSource] Usando MongoDB local");
      break;
  }

  return dataSourceInstance;
}

export function resetDataSource(): void {
  dataSourceInstance = null;
}

export type { DataSource, ProductData, CategoryData } from "./types";
