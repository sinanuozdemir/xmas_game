import { describe, expect, it } from 'vitest';
import { loadPackFromDisk } from '../../city/testing';
import { buildLandmarks } from '../../world/Landmarks';
import './index';

describe('Princeton city pack', () => {
  it('places five recognizable landmarks without layout warnings', () => {
    const { layout } = loadPackFromDisk('princeton');
    expect(layout.landmarks).toHaveLength(5);
    expect(layout.warnings).toEqual([]);
  });

  it('builds finite geometry and colliders within a small budget', () => {
    const { layout } = loadPackFromDisk('princeton');
    for (const viewScale of [1, 0.55]) {
      const result = buildLandmarks(layout.landmarks, { viewScale });
      try {
        expect(result.stats.triangles).toBeGreaterThan(0);
        expect(result.stats.triangles).toBeLessThan(25000);
        expect(result.stats.drawCalls).toBeLessThanOrEqual(10);
        result.group.traverse((object) => {
          if ('geometry' in object) {
            const geometry = object.geometry as import('three').BufferGeometry;
            for (const value of geometry.getAttribute('position').array) expect(Number.isFinite(value)).toBe(true);
          }
        });
        for (const collider of result.colliders) {
          expect(collider.height).toBeGreaterThan(0);
          expect(collider.halfX).toBeGreaterThan(0);
          expect(collider.halfZ).toBeGreaterThan(0);
        }
      } finally {
        result.dispose();
      }
    }
  });
});
