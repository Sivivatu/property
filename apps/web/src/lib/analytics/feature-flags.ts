export function resolveFeatureFlagValue(
  featureKey: string,
  bootstrapFlags: Record<string, boolean | string>,
  runtimeValue: boolean | undefined
): boolean {
  if (typeof runtimeValue === "boolean") {
    return runtimeValue;
  }

  return Boolean(bootstrapFlags[featureKey]);
}
