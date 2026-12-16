import * as THREE from 'three';
import { registerCodeLandmarks, type CodeLandmark } from '../../city/ModelRegistry';
import type { LandmarkKit } from '../../world/Landmarks';

// Stylized Princeton silhouettes, in metres. No external model assets required.
const STONE = 0xbca98b;
const TRIM = 0xe4d7ba;
const SLATE = 0x43514d;
const ORANGE = new THREE.Color(0xff962b).multiplyScalar(2);
const WARM = new THREE.Color(0xffd69a).multiplyScalar(2);

function solid(k: LandmarkKit, x: number, z: number, w: number, d: number, h: number, color = STONE): void {
  k.geo.use({ color, style: 8, flood: 0.7 }).box(x, 0, z, w, h, d);
  k.colliders.push({ x, z, halfX: w / 2, halfZ: d / 2, height: h, yaw: 0 });
}

function lights(k: LandmarkKit, width: number, y: number, z: number): void {
  for (let x = -width / 2; x <= width / 2; x += 1.5) {
    k.bulbs.add(new THREE.Vector3(x, y, z), Math.round(x) % 2 ? WARM : ORANGE, 0.22);
  }
}

function roof(k: LandmarkKit, w: number, d: number, y: number, h: number): void {
  const geometry = new THREE.BufferGeometry();
  const x = w / 2, z = d / 2;
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([
    -x,y,z, x,y,z, 0,y+h,z, x,y,-z, -x,y,-z, 0,y+h,-z,
    -x,y,-z, -x,y,z, 0,y+h,z, -x,y,-z, 0,y+h,z, 0,y+h,-z,
    x,y,z, x,y,-z, 0,y+h,-z, x,y,z, 0,y+h,-z, 0,y+h,z,
  ], 3));
  geometry.computeVertexNormals();
  k.geo.use({ color: SLATE }).geometry(geometry, new THREE.Matrix4());
  geometry.dispose();
}

export const PRINCETON_LANDMARKS: Record<string, CodeLandmark> = {
  'nassau-hall': {
    name: 'Nassau Hall',
    build(k) {
      solid(k, 0, 0, 54, 18, 14);
      k.geo.use({ color: STONE, style: 1, bay: 3.6, storey: 4, y0: 1.5, y1: 13, lit: 0.8, flood: 0.8 }).box(0, 0, 0, 54, 14, 18);
      k.geo.use({ color: TRIM }).box(0, 13.7, 0, 55, 0.7, 19);
      roof(k, 55, 19, 14.4, 5);
      solid(k, 0, 10, 7, 4, 15);
      k.geo.lamp(0, 0.2, 12.1, 2.6, 3.5, 0.15, 1.2);
      k.geo.use({ color: TRIM }).cylinder(0, 19, 0, 2.7, 2.7, 4.2, 8);
      k.geo.use({ color: SLATE }).cylinder(0, 23.2, 0, 3.2, 0.2, 3.2, 8);
      k.geo.use({ color: 0xcfaa54 }).cylinder(0, 26.4, 0, 0.25, 0.05, 1.5, 8);
      lights(k, 54, 14.6, 9.6);
    },
  },
  'fitzrandolph-gate': {
    name: 'FitzRandolph Gate',
    build(k) {
      for (const x of [-9, -4.5, 4.5, 9]) {
        solid(k, x, 0, 1.4, 1.4, 5, TRIM);
        k.geo.use({ color: TRIM }).box(x, 5, 0, 1.8, 0.6, 1.8);
        k.bulbs.add(new THREE.Vector3(x, 5.8, 0), WARM, 0.4);
      }
      // The central entrance stays open, so Santa can pass through.
      k.fine.use({ color: 0x252926, style: 9 });
      for (const side of [-1, 1]) {
        for (let a = 5; a < 9; a += 0.35) k.fine.box(side * a, 0.3, 0, 0.08, 3.8, 0.08);
        for (const y of [1, 3.3]) k.fine.box(side * 6.75, y, 0, 4.5, 0.12, 0.12);
      }
    },
  },
  'university-chapel': {
    name: 'Princeton University Chapel',
    build(k) {
      solid(k, 0, 0, 22, 70, 23);
      k.geo.use({ color: STONE, style: 5, bay: 6, storey: 23, y0: 7, y1: 20, lit: 0.9, flood: 0.7 }).box(0, 0, 0, 22, 23, 70);
      roof(k, 23, 71, 23, 9);
      for (const x of [-12, 12]) {
        solid(k, x, 30, 5, 7, 29);
        k.geo.use({ color: TRIM }).box(x, 29, 30, 5.6, 1, 7.6);
        for (let z = -25; z < 25; z += 10) solid(k, x, z, 2, 3, 18);
      }
      k.geo.lamp(0, 0.2, 35.1, 5, 8, 0.15, 1.2);
      k.geo.use({ color: TRIM }).geometry(new THREE.TorusGeometry(3.8, 0.45, 8, 24), new THREE.Matrix4().makeTranslation(0, 18, 35.2));
      k.geo.lamp(0, 15, 35.15, 6, 6, 0.1, 0.8, 1.5, 0xeaa34b);
      lights(k, 22, 23.3, 35.7);
    },
  },
  'palmer-square': {
    name: 'Palmer Square Christmas Tree',
    build(k) {
      solid(k, 0, 0, 1.2, 1.2, 3, 0x765336);
      for (let i = 0; i < 4; i++) {
        const y = 2 + i * 2.5, r = 5.5 - i;
        k.geo.use({ color: 0x275a3b }).cylinder(0, y, 0, r, 0.1, 5, 12);
        for (let j = 0; j < 20; j++) {
          const t = j / 20 * Math.PI * 2;
          k.bulbs.add(new THREE.Vector3(Math.cos(t) * r, y + 0.3, Math.sin(t) * r), j % 2 ? ORANGE : WARM, 0.24);
        }
      }
      k.bulbs.add(new THREE.Vector3(0, 15, 0), WARM, 0.9);
    },
  },
  'public-library': {
    name: 'Princeton Public Library',
    build(k) {
      solid(k, 0, 0, 32, 28, 14, 0x9f5c43);
      k.geo.use({ color: 0x9f5c43, style: 1, bay: 4, storey: 4, y0: 1, y1: 13, lit: 0.85, flood: 0.7 }).box(0, 0, 0, 32, 14, 28);
      k.geo.use({ color: TRIM }).box(0, 14, 0, 33, 0.8, 29);
      k.geo.use({ color: 0xadc5cc, style: 4, bay: 2, storey: 3, lit: 0.7 }).box(0, 0.4, 14.2, 14, 12, 0.4);
      lights(k, 32, 14.9, 14.7);
    },
  },
};

registerCodeLandmarks('princeton', PRINCETON_LANDMARKS);
