export interface CodeObject {
  name: string;
  type: string;
  fqid: string;
  children?: CodeObject[];
  parent?: CodeObject;
  location?: string; // Functions only
  static?: boolean; // Functions only
}

export type Actor = {
  id: string;
  name: string;
  order: number;
};

export enum NodeType {
  Loop = 1,
  Conditional = 2,
  Function = 3,
  ServerRPC = 4,
  ClientRPC = 5,
  Query = 6,
}

export enum DiffMode {
  Insert = 1,
  Delete = 2,
  Change = 3,
  // The subtree is unchanged but sits under a different parent (or in a different
  // place among its siblings) than in the base. `movedFrom` identifies the former
  // parent.
  Move = 4,
}

// Enough of a node to tell it apart from another one that happens to share its name:
// the actor-qualified name for display, and the id of the actor it ran on for
// comparison. `before` on two different classes is two different nodes, so a block
// moving between them moved; it was not reordered within one of them.
export type NodeIdentity = {
  name: string;
  actorId?: string;
};

export type Action = Loop | FunctionCall | ServerRPC | ClientRPC | Query;

export type ActionPredicate = (action: Action) => boolean;

export type Node = {
  nodeType: NodeType;
  digest: string;
  subtreeDigest: string;
  parent?: Action;
  children: Action[];
  diffMode?: DiffMode;
  elapsed?: number;
  formerName?: string;
  formerResult?: string;
  // DiffMode.Move only: the node this subtree used to be under, or undefined when it
  // used to be a root action.
  movedFrom?: NodeIdentity;
  eventIds: number[];
  // AppMap labels of the call and its callee code object (sorted, omitted when empty).
  // Carried so downstream analysis (e.g. behavioral diffing) can read labels straight
  // from the diagram. Not part of `digest`/`subtreeDigest`, so a pure re-label is not a
  // behavioral change.
  labels?: string[];
};

export type Loop = Node & {
  nodeType: NodeType.Loop;
  count: number;
};

export type Type = {
  name: string;
  properties?: string[];
};

export type Message = Node;

export type FunctionCall = Message &
  Node & {
    nodeType: NodeType.Function;
    caller?: Actor;
    callee: Actor;
    name: string;
    static: boolean;
    stableProperties: Record<string, string | number>;
    returnValue?: ReturnValue;
  };

export type ServerRPC = Message &
  Node & {
    nodeType: NodeType.ServerRPC;
    callee: Actor;
    route: string;
    status: number;
  };

export type ClientRPC = Message &
  Node & {
    nodeType: NodeType.ClientRPC;
    caller: Actor;
    callee: Actor;
    route: string;
    status: number;
  };

export type Query = Message &
  Node & {
    nodeType: NodeType.Query;
    caller: Actor;
    callee: Actor;
    query: string;
  };

export type ReturnValue = {
  returnValueType?: Type;
  raisesException: boolean;
};

export const isLoop = (action: Action): action is Loop => action.nodeType === NodeType.Loop;

export const isFunction = (action: Action): action is FunctionCall =>
  action.nodeType === NodeType.Function;

export const isServerRPC = (action: Action): action is ServerRPC =>
  action.nodeType === NodeType.ServerRPC;

export const isClientRPC = (action: Action): action is ClientRPC =>
  action.nodeType === NodeType.ClientRPC;

export const isQuery = (action: Action): action is Query => action.nodeType === NodeType.Query;

export const actionActors = (action: Action | undefined): (Actor | undefined)[] => {
  if (!action) return [];

  if (isFunction(action) || isClientRPC(action) || isQuery(action))
    return [action.caller, action.callee];

  if (isServerRPC(action)) return [undefined, action.callee];

  return [];
};

export const nodeName = (action: Action | undefined): string => {
  if (!action) return 'undefined';

  switch (action.nodeType) {
    case NodeType.Function:
      return action.name;
    case NodeType.ServerRPC:
    case NodeType.ClientRPC:
      return action.route;
    case NodeType.Query:
      return action.query;
    case NodeType.Loop:
      return 'loop';
  }
};

// `Users#show`, `Users.find`: the node name qualified by the actor it ran on. A query
// or a request names itself, so only a function call needs the actor.
export const qualifiedNodeName = (action: Action | undefined): string => {
  if (!action || !isFunction(action)) return nodeName(action);

  const callee = actionActors(action)[1];
  return callee ? [callee.name, action.name].join(action.static ? '.' : '#') : action.name;
};

export const nodeIdentity = (action: Action): NodeIdentity => ({
  name: qualifiedNodeName(action),
  actorId: actionActors(action)[1]?.id,
});

// Both undefined means both are the top level, which is one place, so it counts as
// the same node.
export const sameNode = (a: NodeIdentity | undefined, b: NodeIdentity | undefined): boolean =>
  a?.name === b?.name && a?.actorId === b?.actorId;

export const nodeResult = (action: Action | undefined): string | undefined => {
  if (!action) return undefined;

  switch (action.nodeType) {
    case NodeType.Function:
      if (!action.returnValue) return;

      if (action.returnValue.returnValueType) return action.returnValue.returnValueType.name;

      if (action.returnValue.raisesException) return 'exception!';
      break;
    case NodeType.ServerRPC:
      return action.status ? action.status.toString() : '<unknown-status>';
    case NodeType.ClientRPC:
      return action.status ? action.status.toString() : '<unknown-status>';
    case NodeType.Query:
      return 'void';
  }
};

export function parseRoute(route: string): { method: string; path?: string } {
  const tokens = route.split(/\s+/);
  return {
    method: tokens[0],
    path: tokens.slice(1).join(' '),
  };
}

export function setParent(action: Action, parent?: Action): void {
  if (parent) action.parent = parent;

  action.children.forEach((child) => setParent(child, action));
}

export function findAncestor(action: Action, test: ActionPredicate): Action | undefined {
  let parent = action.parent;
  while (parent) {
    if (test(parent)) return parent;
    parent = parent.parent;
  }
}

export function hasAncestor(action: Action, test: ActionPredicate): boolean {
  return findAncestor(action, test) !== undefined;
}

export interface Diagram {
  actors: Actor[];
  rootActions: Action[];
}

export enum ValidationResult {
  Invalid = 0,
  Valid = 1,
  AppMap = 2,
}

import buildDiagram, { getActors } from './buildDiagram';
import buildDiffDiagram from './buildDiffDiagram';
import diff from './diff';
import unparseDiagram from './unparseDiagram';
import validateDiagram from './validateDiagram';
export { buildDiagram, buildDiffDiagram, diff, unparseDiagram, validateDiagram, getActors };

export enum FormatType {
  JSON = 'json',
  PlantUML = 'plantuml',
  Text = 'text',
}

export const Formatters = [FormatType.JSON, FormatType.PlantUML, FormatType.Text];

import format from './formatter';
export { format };

import type { SequenceDiagramOptions } from './specification';
import { default as Specification } from './specification';

import { DiffOptions, Diff, Move, MoveType, Position } from './diff';

export { SequenceDiagramOptions, Specification, DiffOptions, Diff, Move, MoveType, Position };
