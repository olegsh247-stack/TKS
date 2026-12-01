export type TksQueryResult<Row> = { rows: Row[] };
export type TksQueryExecutor = <Row = Record<string, unknown>>(
  sql: string,
  parameters?: readonly unknown[],
) => Promise<TksQueryResult<Row>>;

let executeQuery: TksQueryExecutor | null = null;

/** Inject a TKS-owned PostgreSQL executor at the application boundary. */
export function configureTksDatabase(executor: TksQueryExecutor): void {
  executeQuery = executor;
}

/** Clear the executor, primarily for isolated tests and application shutdown. */
export function resetTksDatabase(): void {
  executeQuery = null;
}

export async function query<Row = Record<string, unknown>>(
  sql: string,
  parameters: readonly unknown[] = [],
): Promise<TksQueryResult<Row>> {
  if (!executeQuery) {
    throw new Error("TKS database adapter is not configured. Configure a PostgreSQL executor before querying reference data.");
  }
  return executeQuery<Row>(sql, parameters);
}
