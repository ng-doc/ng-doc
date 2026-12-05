import { Node, Type, TypeFormatFlags } from 'ts-morph';

/**
 * Display type of the node.
 * Structures don't return inferred types, so we need to get the type from the node.
 * @param node
 * @param typeFormatFlags
 */
export function displayType(
  node: Node,
  typeFormatFlags: TypeFormatFlags = TypeFormatFlags.NoTruncation,
): string {
  // A comment written between `=` and the type (the doc comment of a union's first member, for
  // example) is the type node's leading trivia, which `getText()` skips. The full text keeps it,
  // as the node's own text already keeps the comments of the later members.
  return Node.isTypeAliasDeclaration(node)
    ? node.getTypeNodeOrThrow().getFullText().trim()
    : formatType(node.getType(), typeFormatFlags);
}

/**
 *
 * @param type
 * @param typeFormatFlags
 */
export function formatType(
  type: Type,
  typeFormatFlags: TypeFormatFlags = TypeFormatFlags.NoTruncation,
) {
  return type.getText(undefined, typeFormatFlags);
}

/**
 *
 * @param node
 * @param typeFormatFlags
 */
export function displayReturnType(
  node: Node,
  typeFormatFlags: TypeFormatFlags = TypeFormatFlags.NoTruncation,
): string {
  if (Node.isReturnTyped(node)) {
    return node.getReturnType().getText(undefined, typeFormatFlags);
  }
  return '';
}
