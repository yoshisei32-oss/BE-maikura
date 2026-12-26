import * as THREE from 'three';
import type {
  AbilityDefinition,
  CustomMoveParams,
  ElementId,
} from '../types/addon';

/** Uniform visual & hitbox enlargement applied to all ultimate 3D models */
export const ULT_MODEL_SCALE = 1.25;

const PX = 1 / 16;
const DEG = Math.PI / 180;

/**
 * Restricts hitbox measurement to each ult's primary striking bones when an ult
 * also contains small flying debris or a backdrop behind the caster.
 */
const ULT_HITBOX_BONE_FILTER: Partial<Record<ElementId, Set<string>>> = {
  earth: new Set(['fist_arm']),
  blood: new Set(['blood_wave']),
};

interface CachedUltRig {
  root: THREE.Group;
  bones: Map<string, { group: THREE.Group; localPivot: [number, number, number] }>;
}

const rigCache = new Map<ElementId, CachedUltRig>();

function getUltRig(ab: AbilityDefinition): CachedUltRig {
  const existing = rigCache.get(ab.id);
  if (existing) return existing;

  const root = new THREE.Group();
  const basePivots = new Map<string, [number, number, number]>();
  const bones = new Map<string, { group: THREE.Group; localPivot: [number, number, number] }>();

  for (const b of ab.ultBones) {
    const g = new THREE.Group();
    basePivots.set(b.name, b.pivot);
    const parentEntry = b.parent ? bones.get(b.parent) : undefined;
    const parentPivot = b.parent ? basePivots.get(b.parent) : undefined;
    const lp: [number, number, number] =
      parentEntry && parentPivot
        ? [
            (b.pivot[0] - parentPivot[0]) * PX,
            (b.pivot[1] - parentPivot[1]) * PX,
            (b.pivot[2] - parentPivot[2]) * PX,
          ]
        : [b.pivot[0] * PX, b.pivot[1] * PX, b.pivot[2] * PX];

    g.position.set(lp[0], lp[1], lp[2]);
    if (parentEntry) {
      parentEntry.group.add(g);
    } else {
      root.add(g);
    }
    bones.set(b.name, { group: g, localPivot: lp });

    for (const c of b.cubes) {
      const w = Math.max(0.01, c.size[0] * PX);
      const h = Math.max(0.01, c.size[1] * PX);
      const d = Math.max(0.01, c.size[2] * PX);
      const geo = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geo);

      const cx = (c.origin[0] + c.size[0] / 2) * PX;
      const cy = (c.origin[1] + c.size[1] / 2) * PX;
      const cz = (c.origin[2] + c.size[2] / 2) * PX;

      if (c.pivot && c.rotation) {
        const subPivot = new THREE.Group();
        const px = c.pivot[0] * PX;
        const py = c.pivot[1] * PX;
        const pz = c.pivot[2] * PX;
        subPivot.position.set(
          px - b.pivot[0] * PX,
          py - b.pivot[1] * PX,
          pz - b.pivot[2] * PX
        );
        subPivot.rotation.set(
          c.rotation[0] * DEG,
          c.rotation[1] * DEG,
          c.rotation[2] * DEG
        );
        mesh.position.set(cx - px, cy - py, cz - pz);
        subPivot.add(mesh);
        g.add(subPivot);
      } else {
        mesh.position.set(
          cx - b.pivot[0] * PX,
          cy - b.pivot[1] * PX,
          cz - b.pivot[2] * PX
        );
        if (c.rotation) {
          mesh.rotation.set(
            c.rotation[0] * DEG,
            c.rotation[1] * DEG,
            c.rotation[2] * DEG
          );
        }
        g.add(mesh);
      }
    }
  }

  const entry: CachedUltRig = { root, bones };
  rigCache.set(ab.id, entry);
  return entry;
}

export interface WorldBoxBounds {
  x: number;
  y: number;
  z: number;
  width: number;
  height: number;
  depth: number;
}

/**
 * Evaluates the actual rendered world-space bounding box of an ultimate's 3D
 * model at normalized time t, scaled by ULT_MODEL_SCALE.
 */
export function sampleUltWorldBounds(
  ab: AbilityDefinition,
  phase: 'idle' | 'ult_charge' | 'ult_release',
  t: number
): WorldBoxBounds | null {
  const rig = getUltRig(ab);
  rig.root.scale.setScalar(ULT_MODEL_SCALE);

  const clampedT = Math.max(0, Math.min(1, t));
  rig.bones.forEach(({ group, localPivot }, name) => {
    const pose = ab.evaluateUltPose(name, clampedT, phase);
    const dp = pose.position ?? [0, 0, 0];
    const dr = pose.rotation ?? [0, 0, 0];
    const ds = pose.scale ?? [1, 1, 1];
    group.position.set(
      localPivot[0] + dp[0] * PX,
      localPivot[1] + dp[1] * PX,
      localPivot[2] + dp[2] * PX
    );
    group.rotation.set(dr[0] * DEG, dr[1] * DEG, dr[2] * DEG);
    group.scale.set(ds[0], ds[1], ds[2]);
    group.visible =
      phase === 'ult_release' ? Math.max(ds[0], ds[1], ds[2]) > 0.025 : true;
  });

  rig.root.updateMatrixWorld(true);

  const allow = ULT_HITBOX_BONE_FILTER[ab.id];
  const box = new THREE.Box3();
  rig.bones.forEach(({ group }, name) => {
    if (allow && !allow.has(name)) return;
    let cur: THREE.Object3D | null = group;
    while (cur) {
      if (!cur.visible) return;
      cur = cur.parent;
    }
    const boneBox = new THREE.Box3();
    for (const child of group.children) {
      boneBox.expandByObject(child);
    }
    if (!boneBox.isEmpty()) {
      box.union(boneBox);
    }
  });

  if (box.isEmpty()) return null;

  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);

  return {
    x: center.x,
    y: center.y,
    z: center.z,
    width: Math.max(0.1, size.x),
    height: Math.max(0.1, size.y),
    depth: Math.max(0.1, size.z),
  };
}

export interface SyncedUltHitbox extends WorldBoxBounds {
  active: boolean;
}

/**
 * Returns the exact 1:1 visual hitbox of an ultimate during ult_release,
 * honoring any user parameter overrides relative to the default hitbox size.
 */
export function evaluateSyncedUltHitbox(
  ab: AbilityDefinition,
  t: number,
  ultParams: CustomMoveParams
): SyncedUltHitbox {
  const evalCfg = {
    ...ab.ult,
    travelDistance: ultParams.travelDistance,
    hitbox: {
      ...ab.ult.hitbox,
      width: ultParams.hitboxWidth,
      height: ultParams.hitboxHeight,
      depth: ultParams.hitboxDepth,
    },
  };
  const offset = ab.evaluateUltHitboxOffset(t, evalCfg);
  const bounds = sampleUltWorldBounds(ab, 'ult_release', t);

  if (!bounds) {
    return {
      x: offset.x * ULT_MODEL_SCALE,
      y: offset.y * ULT_MODEL_SCALE,
      z: offset.z * ULT_MODEL_SCALE,
      width: ultParams.hitboxWidth * offset.scale * ULT_MODEL_SCALE,
      height: ultParams.hitboxHeight * offset.scale * ULT_MODEL_SCALE,
      depth: ultParams.hitboxDepth * offset.scale * ULT_MODEL_SCALE,
      active: offset.active,
    };
  }

  const ratioW = ab.ult.hitbox.width > 0 ? ultParams.hitboxWidth / ab.ult.hitbox.width : 1;
  const ratioH = ab.ult.hitbox.height > 0 ? ultParams.hitboxHeight / ab.ult.hitbox.height : 1;
  const ratioD = ab.ult.hitbox.depth > 0 ? ultParams.hitboxDepth / ab.ult.hitbox.depth : 1;

  return {
    x: bounds.x,
    y: bounds.y,
    z: bounds.z,
    width: bounds.width * ratioW,
    height: bounds.height * ratioH,
    depth: bounds.depth * ratioD,
    active: offset.active,
  };
}

export interface UltHitboxTrackPoint {
  t: number;
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  scale: number;
  active: boolean;
}

const r2 = (n: number): number => Math.round(n * 100) / 100;
const r3 = (n: number): number => Math.round(n * 1000) / 1000;

/**
 * Samples the exact animated 3D world-space hitbox track for Bedrock export.
 */
export function buildUltHitboxTrack(
  ab: AbilityDefinition,
  ultParams: CustomMoveParams,
  sampleCount = 20
): UltHitboxTrackPoint[] {
  const pts: UltHitboxTrackPoint[] = [];
  for (let i = 0; i <= sampleCount; i++) {
    const t = i / sampleCount;
    const hb = evaluateSyncedUltHitbox(ab, t, ultParams);
    pts.push({
      t: r3(t),
      x: r2(hb.x),
      y: r2(hb.y),
      z: r2(hb.z),
      w: r2(hb.width),
      h: r2(hb.height),
      d: r2(hb.depth),
      scale: 1,
      active: Boolean(hb.active),
    });
  }
  return pts;
}
