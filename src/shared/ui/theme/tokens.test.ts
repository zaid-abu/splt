import {
  MATERIAL_COLORS,
  MATERIAL_ELEVATION,
  MATERIAL_MOTION,
  MATERIAL_SHAPES,
  MATERIAL_SPACING,
  MATERIAL_TYPOGRAPHY,
} from "./tokens";

describe("Material 3 Expressive foundation", () => {
  it("defines complete light and dark role palettes", () => {
    expect(Object.keys(MATERIAL_COLORS.light).sort()).toEqual(
      Object.keys(MATERIAL_COLORS.dark).sort()
    );
    expect(MATERIAL_COLORS.light.primary).not.toBe(MATERIAL_COLORS.dark.primary);
  });

  it("keeps touch-safe shape and spacing primitives", () => {
    expect(MATERIAL_SHAPES.medium).toBe(16);
    expect(MATERIAL_SPACING.lg).toBe(16);
    expect(MATERIAL_SPACING.xl).toBe(24);
  });

  it("provides all typography roles used by shared primitives", () => {
    expect(MATERIAL_TYPOGRAPHY.bodyLarge.lineHeight).toBeGreaterThan(
      MATERIAL_TYPOGRAPHY.bodyLarge.fontSize
    );
    expect(MATERIAL_TYPOGRAPHY.numeric.fontFamily).toContain("IBMPlexMono");
  });

  it("centralizes motion and elevation values", () => {
    expect(MATERIAL_MOTION.fast).toBeLessThan(MATERIAL_MOTION.standard);
    expect(MATERIAL_ELEVATION.level1).toBeGreaterThan(MATERIAL_ELEVATION.level0);
  });
});
