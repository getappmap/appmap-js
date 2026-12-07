import type sqlite3 from 'better-sqlite3';

export interface LabelRow {
  label: string;
  count: number;
  sample_fqid: string | null;
}

// Labels in the database, ranked by the number of functions that carry
// them: in the classMap, or on any of their calls (call event labels, such
// as the algorithm a signing call used).
export function listLabels(db: sqlite3.Database): LabelRow[] {
  return db
    .prepare(
      `SELECT a.label                  AS label,
              COUNT(DISTINCT a.code_object_id) AS count,
              MIN(co.fqid)             AS sample_fqid
       FROM (SELECT label, code_object_id FROM labels
             UNION
             SELECT cl.label, fc.code_object_id
             FROM call_labels cl
             JOIN function_calls fc ON fc.id = cl.function_call_id) a
       LEFT JOIN code_objects co ON co.id = a.code_object_id
       GROUP BY a.label
       ORDER BY count DESC, a.label`
    )
    .all() as LabelRow[];
}
