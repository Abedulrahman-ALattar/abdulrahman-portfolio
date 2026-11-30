// Shared project anchor helpers so orbit badges and project cards always match.

export function projectAnchorId(id) {
  return `project-${id}`;
}

export function projectHash(id) {
  return `#${projectAnchorId(id)}`;
}
