import sqlite3 from 'better-sqlite3';

import type { CodeObjectType, Label } from '@appland/models';

// Minimal classMap node shape used by the walk. Stays loose to avoid
// coupling to @appland/models per V3 ("no @appland/models for ingestion");
// only leaf type names are imported (type-only).
export interface ClassMapNode {
  type?: CodeObjectType;
  name?: string;
  static?: boolean;
  location?: string;
  labels?: Label[];
  children?: ClassMapNode[];
}

export function buildFqid(
  packageTokens: readonly string[],
  classTokens: readonly string[],
  method: string,
  isStatic: boolean
): string {
  const pkg = packageTokens.join('/');
  const cls = classTokens.join('::');
  const methodSep = isStatic ? '.' : '#';
  if (pkg && cls) return `${pkg}/${cls}${methodSep}${method}`;
  if (pkg) return `${pkg}${methodSep}${method}`;
  if (cls) return `${cls}${methodSep}${method}`;
  return `${methodSep}${method}`;
}

// The package and class chain of an event's defined_class, shaped the way
// the classMap would have them: a Ruby/C++ chain splits into classes
// ("Foo::Bar" → "", ["Foo","Bar"]); a Java/Python dot-form name splits into
// package and class ("org.example.Foo" → "org/example", ["Foo"]).
export function splitDefinedClass(definedClass: string): {
  package: string;
  classes: string[];
} {
  if (definedClass.includes('::')) return { package: '', classes: definedClass.split('::') };
  const dotIdx = definedClass.lastIndexOf('.');
  if (dotIdx > 0)
    return {
      package: definedClass.slice(0, dotIdx).split('.').join('/'),
      classes: [definedClass.slice(dotIdx + 1)],
    };
  return { package: '', classes: [definedClass] };
}

// Walk the classMap tree, insert one code_objects row per function node,
// insert its labels, and return a map of "{location}|{method}" →
// code_object_id. The method component disambiguates classMap entries
// that share a path:lineno (e.g. Spring Data proxy methods), preventing
// the function_calls linker from binding events to the wrong code_object.
//
// Each function is decomposed into:
//   - package : slash-joined package path  (e.g. "app/services/idempotency")
//   - class   : ::-joined class chain      (e.g. "Outer::Inner")
//   - method  : leaf method name           (e.g. "generate")
//   - is_static : 1 for static, 0 for instance
//
// fqid is derived from these and matches @appland/models' codeObjectId.js:
//   - between package and class:           '/'
//   - between class and child class:       '::'
//   - between class and function method:   '.' (static) or '#' (instance)
//
// Behavior preserved from the Python prototype:
//   - Function node names with an auxtype suffix like " (get)" are trimmed.
//   - Functions without a location are skipped (e.g., C-extensions).
//   - When descending from a package, the class chain resets (a class
//     directly under a package starts a fresh chain).
export function importCodeObjects(
  db: sqlite3.Database,
  classMap: readonly ClassMapNode[]
): Map<string, number> {
  const lookup = new Map<string, number>();

  const insertCodeObject = db.prepare(
    `INSERT OR IGNORE INTO code_objects (fqid, package, classes, leaf_class, method, is_static)
     VALUES (?, ?, ?, ?, ?, ?)`
  );
  const selectCodeObjectId = db.prepare(`SELECT id FROM code_objects WHERE fqid = ?`);
  const insertLabel = db.prepare(
    `INSERT OR IGNORE INTO labels (code_object_id, label) VALUES (?, ?)`
  );

  function walk(
    node: ClassMapNode,
    packageTokens: readonly string[],
    classTokens: readonly string[]
  ): void {
    const nodeType = node.type;
    const name = node.name ?? '';

    if (nodeType === 'function') {
      const location = node.location;
      if (!location) return;

      const parenIdx = name.indexOf(' (');
      const methodName = parenIdx >= 0 ? name.slice(0, parenIdx) : name;
      const isStatic = !!node.static;

      const fqid = buildFqid(packageTokens, classTokens, methodName, isStatic);

      const leafClass = classTokens.length > 0 ? classTokens[classTokens.length - 1] : '';
      insertCodeObject.run(
        fqid,
        packageTokens.join('/'),
        JSON.stringify([...classTokens]),
        leafClass,
        methodName,
        isStatic ? 1 : 0
      );
      const row = selectCodeObjectId.get(fqid) as { id: number };
      // Key includes the method name so multiple functions sharing a
      // path:lineno (e.g. Spring Data proxy methods) each map to their
      // own code_object instead of clobbering one another.
      lookup.set(`${location}|${methodName}`, row.id);

      const labels = node.labels ?? [];
      for (const label of labels) insertLabel.run(row.id, label);
      return;
    }

    let nextPackageTokens = packageTokens;
    let nextClassTokens = classTokens;
    if (nodeType === 'package') {
      nextPackageTokens = [...packageTokens, name];
      nextClassTokens = []; // package descent resets the class chain
    } else if (nodeType === 'class') {
      nextClassTokens = [...classTokens, name];
    }

    const children = node.children ?? [];
    for (const child of children) walk(child, nextPackageTokens, nextClassTokens);
  }

  for (const root of classMap) walk(root, [], []);

  return lookup;
}
