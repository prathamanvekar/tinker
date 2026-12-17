const locks = new Set<string>();
export function acquireRepository(directory: string) {
  if (locks.has(directory))
    throw new Error("This repository already has an active task or analysis.");
  locks.add(directory);
  return () => locks.delete(directory);
}
