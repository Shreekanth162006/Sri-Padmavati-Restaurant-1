import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  RotateCw,
  Pause,
  ZoomIn,
  ZoomOut,
  Ruler,
  RotateCcw,
  Sun,
  Moon,
  Move3d,
} from 'lucide-react';
import { getDish3DMeta } from '../utils/dish3dMeta';

// ── Minimal 3D Matrix Math ──────────────────────────────────────────────────
function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function mat4Multiply(a, b) {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      out[col * 4 + row] =
        a[0 * 4 + row] * b[col * 4 + 0] +
        a[1 * 4 + row] * b[col * 4 + 1] +
        a[2 * 4 + row] * b[col * 4 + 2] +
        a[3 * 4 + row] * b[col * 4 + 3];
    }
  }
  return out;
}

function mat4Translate(tx, ty, tz) {
  return new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    tx, ty, tz, 1,
  ]);
}

function mat4RotateX(rad) {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return new Float32Array([
    1, 0, 0, 0,
    0, c, s, 0,
    0, -s, c, 0,
    0, 0, 0, 1,
  ]);
}

function mat4RotateY(rad) {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return new Float32Array([
    c, 0, -s, 0,
    0, 1, 0, 0,
    s, 0, c, 0,
    0, 0, 0, 1,
  ]);
}

function mat4RotateZ(rad) {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return new Float32Array([
    c, s, 0, 0,
    -s, c, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1,
  ]);
}

// ── Procedural 3D Geometry Builders ─────────────────────────────────────────
function createLatheGeometry(profile, segments = 48) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const profileNormals = profile.map((_, i) => {
    const prev = profile[Math.max(0, i - 1)];
    const next = profile[Math.min(profile.length - 1, i + 1)];
    const dr = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const len = Math.hypot(dr, dy) || 1;
    return [dy / len, -dr / len];
  });

  for (let s = 0; s <= segments; s++) {
    const theta = (s / segments) * Math.PI * 2;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);

    for (let p = 0; p < profile.length; p++) {
      const [r, y] = profile[p];
      const [nr, ny] = profileNormals[p];
      positions.push(r * cos, y, r * sin);
      normals.push(nr * cos, ny, nr * sin);
      uvs.push(s / segments, p / (profile.length - 1));
    }
  }

  const stride = profile.length;
  for (let s = 0; s < segments; s++) {
    for (let p = 0; p < stride - 1; p++) {
      const a = s * stride + p;
      const b = (s + 1) * stride + p;
      const c = (s + 1) * stride + (p + 1);
      const d = s * stride + (p + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function createFoodMoundGeometry(radius = 0.72, baseHeight = 0.14, peakHeight = 0.36, rings = 20, segments = 44, seed = 1) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const getHeight = (rNorm, theta) => {
    const dome = Math.cos(rNorm * Math.PI * 0.5);
    const organic =
      0.03 * Math.sin(theta * 5 + rNorm * 4 + seed) +
      0.022 * Math.cos(theta * 8 - rNorm * 6) +
      0.015 * Math.sin(rNorm * 10 + theta * 3);
    return baseHeight + (peakHeight - baseHeight) * Math.pow(Math.max(0, dome), 0.78) + organic * (1 - rNorm * 0.65);
  };

  for (let i = 0; i <= rings; i++) {
    const rNorm = i / rings;
    const r = rNorm * radius;
    for (let j = 0; j <= segments; j++) {
      const theta = (j / segments) * Math.PI * 2;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);
      const x = r * cos;
      const z = r * sin;
      const y = getHeight(rNorm, theta);

      positions.push(x, y, z);

      const eps = 0.02;
      const hR = getHeight(Math.min(1, rNorm + eps), theta);
      const hT = getHeight(rNorm, theta + eps);
      const dYdR = (hR - y) / (eps * radius || 0.01);
      const dYdT = r > 0.01 ? (hT - y) / (eps * r) : 0;
      const nx = -dYdR * cos + dYdT * sin;
      const nz = -dYdR * sin - dYdT * cos;
      const ny = 1.0;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      normals.push(nx / nLen, ny / nLen, nz / nLen);
      uvs.push(0.5 + x / (2 * radius), 0.5 + z / (2 * radius));
    }
  }

  const stride = segments + 1;
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < segments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function createSphereGeometry(radius = 0.12, latSeg = 14, lonSeg = 20, scaleY = 1.0) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let lat = 0; lat <= latSeg; lat++) {
    const theta = (lat / latSeg) * Math.PI;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    for (let lon = 0; lon <= lonSeg; lon++) {
      const phi = (lon / lonSeg) * Math.PI * 2;
      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const x = radius * sinT * cosP;
      const y = radius * scaleY * cosT;
      const z = radius * sinT * sinP;
      positions.push(x, y, z);
      const nx = sinT * cosP;
      const ny = cosT / scaleY;
      const nz = sinT * sinP;
      const len = Math.hypot(nx, ny, nz) || 1;
      normals.push(nx / len, ny / len, nz / len);
      uvs.push(lon / lonSeg, lat / latSeg);
    }
  }

  const stride = lonSeg + 1;
  for (let lat = 0; lat < latSeg; lat++) {
    for (let lon = 0; lon < lonSeg; lon++) {
      const a = lat * stride + lon;
      const b = (lat + 1) * stride + lon;
      const c = (lat + 1) * stride + (lon + 1);
      const d = lat * stride + (lon + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function createBoxGeometry(w = 0.14, h = 0.1, d = 0.14) {
  const hw = w / 2;
  const hh = h / 2;
  const hd = d / 2;
  const faces = [
    { n: [0, 1, 0], pts: [[-hw, hh, -hd], [-hw, hh, hd], [hw, hh, hd], [hw, hh, -hd]] },
    { n: [0, -1, 0], pts: [[-hw, -hh, hd], [-hw, -hh, -hd], [hw, -hh, -hd], [hw, -hh, hd]] },
    { n: [0, 0, 1], pts: [[-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd]] },
    { n: [0, 0, -1], pts: [[hw, -hh, -hd], [-hw, -hh, -hd], [-hw, hh, -hd], [hw, hh, -hd]] },
    { n: [1, 0, 0], pts: [[hw, -hh, hd], [hw, -hh, -hd], [hw, hh, -hd], [hw, hh, hd]] },
    { n: [-1, 0, 0], pts: [[-hw, -hh, -hd], [-hw, -hh, hd], [-hw, hh, hd], [-hw, hh, -hd]] },
  ];
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  faces.forEach((f, fi) => {
    const base = fi * 4;
    f.pts.forEach((p, pi) => {
      positions.push(p[0], p[1], p[2]);
      normals.push(f.n[0], f.n[1], f.n[2]);
      uvs.push(pi === 1 || pi === 2 ? 1 : 0, pi >= 2 ? 1 : 0);
    });
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  });

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function createCylinderGeometry(rTop = 0.05, rBot = 0.05, len = 0.24, segs = 16) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const half = len / 2;

  for (let i = 0; i <= 1; i++) {
    const x = i === 0 ? -half : half;
    const r = i === 0 ? rBot : rTop;
    for (let s = 0; s <= segs; s++) {
      const a = (s / segs) * Math.PI * 2;
      const cy = Math.cos(a);
      const cz = Math.sin(a);
      positions.push(x, r * cy, r * cz);
      normals.push(0, cy, cz);
      uvs.push(i, s / segs);
    }
  }

  const stride = segs + 1;
  for (let s = 0; s < segs; s++) {
    const a = s;
    const b = stride + s;
    const c = stride + s + 1;
    const d = s + 1;
    indices.push(a, b, d, b, c, d);
  }

  // End caps
  const capStart = positions.length / 3;
  positions.push(-half, 0, 0);
  normals.push(-1, 0, 0);
  uvs.push(0.5, 0.5);
  for (let s = 0; s <= segs; s++) {
    const a = (s / segs) * Math.PI * 2;
    positions.push(-half, rBot * Math.cos(a), rBot * Math.sin(a));
    normals.push(-1, 0, 0);
    uvs.push(0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a));
  }
  for (let s = 1; s <= segs; s++) {
    indices.push(capStart, capStart + s + 1, capStart + s);
  }

  const capEnd = positions.length / 3;
  positions.push(half, 0, 0);
  normals.push(1, 0, 0);
  uvs.push(0.5, 0.5);
  for (let s = 0; s <= segs; s++) {
    const a = (s / segs) * Math.PI * 2;
    positions.push(half, rTop * Math.cos(a), rTop * Math.sin(a));
    normals.push(1, 0, 0);
    uvs.push(0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a));
  }
  for (let s = 1; s <= segs; s++) {
    indices.push(capEnd, capEnd + s, capEnd + s + 1);
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function createTorusGeometry(majorR = 0.24, minorR = 0.09, majorSeg = 32, minorSeg = 18) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= majorSeg; i++) {
    const u = (i / majorSeg) * Math.PI * 2;
    const cu = Math.cos(u);
    const su = Math.sin(u);

    for (let j = 0; j <= minorSeg; j++) {
      const v = (j / minorSeg) * Math.PI * 2;
      const cv = Math.cos(v);
      const sv = Math.sin(v);

      const x = (majorR + minorR * cv) * cu;
      const z = (majorR + minorR * cv) * su;
      const y = minorR * sv;

      positions.push(x, y, z);
      normals.push(cv * cu, sv, cv * su);
      uvs.push(i / majorSeg, j / minorSeg);
    }
  }

  const stride = minorSeg + 1;
  for (let i = 0; i < majorSeg; i++) {
    for (let j = 0; j < minorSeg; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function createDosaConeGeometry(length = 1.44, radiusLeft = 0.06, radiusRight = 0.31, radialSeg = 32, lengthSeg = 24) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= lengthSeg; i++) {
    const t = i / lengthSeg;
    const x = -length * 0.5 + t * length;
    const r = radiusLeft + (radiusRight - radiusLeft) * Math.pow(t, 0.85);
    const centerY = r * 0.7 + 0.02 * Math.sin(t * Math.PI);

    for (let j = 0; j <= radialSeg; j++) {
      const theta = (j / radialSeg) * Math.PI * 2;
      const y = centerY + r * 0.72 * Math.sin(theta);
      const z = r * Math.cos(theta);

      positions.push(x, y, z);
      const nx = -(radiusRight - radiusLeft) / length;
      const ny = Math.sin(theta);
      const nz = Math.cos(theta);
      const len = Math.hypot(nx, ny, nz) || 1;
      normals.push(nx / len, ny / len, nz / len);
      uvs.push(t, j / radialSeg);
    }
  }

  const stride = radialSeg + 1;
  for (let i = 0; i < lengthSeg; i++) {
    for (let j = 0; j < radialSeg; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function createRoundedTrayGeometry(w = 1.85, d = 1.35, h = 0.07) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const segs = 56;
  const rx = w / 2;
  const rz = d / 2;

  positions.push(0, h, 0);
  normals.push(0, 1, 0);
  uvs.push(0.5, 0.5);

  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72);
    const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72);
    const x = rx * sx;
    const z = rz * sz;
    positions.push(x, h, z);
    normals.push(0, 1, 0);
    uvs.push(0.5 + x / w, 0.5 + z / d);
  }

  for (let i = 1; i <= segs; i++) {
    indices.push(0, i, i + 1);
  }

  const baseIdx = positions.length / 3;
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72);
    const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.72);
    const x = rx * sx;
    const z = rz * sz;
    positions.push(x * 1.02, h + 0.02, z * 1.02);
    normals.push(ca, 0.2, sa);
    uvs.push(i / segs, 0);

    positions.push(x * 0.96, 0, z * 0.96);
    normals.push(ca, -0.3, sa);
    uvs.push(i / segs, 1);
  }

  for (let i = 0; i < segs; i++) {
    const a = baseIdx + i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, c, b, b, c, d);
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

function createShadowDisc(radius = 1.15, segments = 48) {
  const positions = [0, -0.005, 0];
  const normals = [0, 1, 0];
  const uvs = [0.5, 0.5];
  const indices = [];
  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    positions.push(radius * c, -0.005, radius * s);
    normals.push(0, 1, 0);
    uvs.push(0.5 + 0.5 * c, 0.5 + 0.5 * s);
  }
  for (let i = 1; i <= segments; i++) {
    indices.push(0, i, i + 1);
  }
  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices),
  };
}

// Helper to add a steel katori bowl with sculpted contents + optional garnish
function pushKatori(parts, offset, fillCol, garnishDots = []) {
  const katoriProfile = [
    [0.0, 0.0],
    [0.14, 0.0],
    [0.2, 0.14],
    [0.22, 0.16],
    [0.19, 0.16],
    [0.14, 0.03],
    [0.0, 0.03],
  ];
  parts.push({
    geo: createLatheGeometry(katoriProfile, 28),
    color: [0.85, 0.86, 0.85],
    specular: 0.65,
    shininess: 48.0,
    pattern: 0,
    offset,
  });
  parts.push({
    geo: createFoodMoundGeometry(0.18, 0.11, 0.15, 8, 22, offset[0] * 10),
    color: fillCol,
    specular: 0.25,
    shininess: 18.0,
    pattern: 3,
    offset,
  });
  garnishDots.forEach(([gx, gz, col]) => {
    parts.push({
      geo: createSphereGeometry(0.02, 8, 10, 0.6),
      color: col,
      specular: 0.2,
      shininess: 12.0,
      pattern: 0,
      offset: [offset[0] + gx, offset[1] + 0.145, offset[2] + gz],
    });
  });
}

// ── Complete Multi-Part 3D Food Assemblies ───────────────────────────────────
function buildDishParts(meta) {
  const parts = [];
  const { preset, variant, primaryColor, secondaryColor, garnishColor } = meta;

  const steelPlateProfile = [
    [0.0, 0.0],
    [0.84, 0.0],
    [0.98, 0.05],
    [1.06, 0.11],
    [1.03, 0.12],
    [0.91, 0.06],
    [0.82, 0.025],
    [0.0, 0.025],
  ];

  const stonewareBowlProfile = [
    [0.0, 0.0],
    [0.44, 0.0],
    [0.46, 0.04],
    [0.72, 0.2],
    [0.84, 0.44],
    [0.86, 0.48],
    [0.81, 0.48],
    [0.69, 0.24],
    [0.45, 0.07],
    [0.0, 0.05],
  ];

  parts.push({
    geo: createShadowDisc(preset === 'thali-feast' ? 1.32 : 1.15),
    color: [0.04, 0.08, 0.05],
    specular: 0.0,
    shininess: 1.0,
    pattern: 0,
    isShadow: 1,
    offset: [0, 0, 0],
  });

  if (preset === 'dosa-platter') {
    parts.push({
      geo: createLatheGeometry(steelPlateProfile, 56),
      color: [0.85, 0.86, 0.85],
      specular: 0.68,
      shininess: 52.0,
      pattern: 0,
      offset: [0, 0, 0],
    });
    parts.push({
      geo: createLatheGeometry([[0, 0.03], [0.86, 0.03], [0.86, 0.04], [0, 0.04]], 48),
      color: [0.16, 0.4, 0.21],
      specular: 0.16,
      shininess: 14.0,
      pattern: 4,
      offset: [0, 0, 0],
    });

    if (variant === 'uthappam') {
      parts.push({
        geo: createFoodMoundGeometry(0.56, 0.04, 0.15, 16, 40, 2),
        color: primaryColor,
        specular: 0.2,
        shininess: 16.0,
        pattern: 1,
        offset: [-0.04, 0.02, 0.18],
      });
      // Onion, tomato & coriander toppings on uthappam
      const toppings = [
        [-0.22, 0.18, [0.92, 0.86, 0.88]],
        [0.12, 0.24, [0.84, 0.22, 0.16]],
        [-0.08, 0.34, garnishColor],
        [0.06, 0.06, [0.92, 0.86, 0.88]],
        [-0.26, 0.3, [0.84, 0.22, 0.16]],
        [0.2, 0.12, garnishColor],
      ];
      toppings.forEach(([tx, tz, col]) => {
        parts.push({
          geo: createBoxGeometry(0.065, 0.035, 0.065),
          color: col,
          specular: 0.15,
          shininess: 12.0,
          pattern: 0,
          offset: [tx, 0.15, tz],
          rotY: tx * 4,
        });
      });
    } else {
      // Crisp roasted dosa cone + visible spiced potato masala filling
      parts.push({
        geo: createDosaConeGeometry(1.4, 0.06, 0.3),
        color: primaryColor,
        specular: 0.28,
        shininess: 22.0,
        pattern: 1,
        offset: [-0.04, 0.04, 0.2],
        rotY: 0.16,
      });
      parts.push({
        geo: createSphereGeometry(0.16, 12, 18, 0.78),
        color: secondaryColor,
        specular: 0.16,
        shininess: 12.0,
        pattern: 5,
        offset: [0.58, 0.21, 0.09],
      });
    }

    pushKatori(parts, [-0.46, 0.03, -0.34], [0.96, 0.95, 0.9], [
      [0.04, 0.03, [0.16, 0.14, 0.12]],
      [-0.05, -0.02, garnishColor],
    ]);
    pushKatori(parts, [0.02, 0.03, -0.45], [0.78, 0.36, 0.12], [
      [0.02, 0.02, garnishColor],
    ]);
    pushKatori(parts, [0.46, 0.03, -0.3], [0.82, 0.28, 0.14]);
  } else if (preset === 'idli-plate' || preset === 'vada-plate') {
    parts.push({
      geo: createLatheGeometry(steelPlateProfile, 56),
      color: [0.93, 0.91, 0.86],
      specular: 0.42,
      shininess: 32.0,
      pattern: 0,
      offset: [0, 0, 0],
    });

    if (preset === 'vada-plate') {
      [
        [-0.28, 0.12, 0.18, 0.1],
        [0.24, 0.12, 0.26, 0.6],
      ].forEach(([ox, oy, oz, r]) => {
        parts.push({
          geo: createTorusGeometry(0.21, 0.088, 32, 18),
          color: primaryColor,
          specular: 0.24,
          shininess: 18.0,
          pattern: 1,
          offset: [ox, oy, oz],
          rotY: r,
        });
        // Peppercorn & curry leaf accents
        parts.push({
          geo: createSphereGeometry(0.022, 8, 10, 0.7),
          color: [0.16, 0.14, 0.12],
          specular: 0.2,
          shininess: 15.0,
          pattern: 0,
          offset: [ox + 0.16, oy + 0.08, oz + 0.06],
        });
        parts.push({
          geo: createBoxGeometry(0.06, 0.014, 0.035),
          color: garnishColor,
          specular: 0.2,
          shininess: 15.0,
          pattern: 0,
          offset: [ox - 0.15, oy + 0.08, oz - 0.04],
          rotY: r,
        });
      });
    } else if (variant === 'podi') {
      // Cluster of golden ghee podi idlis
      const miniCoords = [
        [-0.25, 0.03, 0.22],
        [0.05, 0.03, 0.3],
        [0.32, 0.03, 0.16],
        [-0.14, 0.03, -0.02],
        [0.16, 0.03, 0.04],
      ];
      miniCoords.forEach(([ox, oy, oz], idx) => {
        parts.push({
          geo: createFoodMoundGeometry(0.16, 0.02, 0.13, 12, 24, idx + 1),
          color: primaryColor,
          specular: 0.34,
          shininess: 28.0,
          pattern: 1,
          offset: [ox, oy, oz],
        });
      });
    } else {
      // 3 fluffy steamed white idlis
      [
        [-0.28, 0.03, 0.2],
        [0.26, 0.03, 0.22],
        [-0.02, 0.03, -0.08],
      ].forEach(([ox, oy, oz], idx) => {
        parts.push({
          geo: createFoodMoundGeometry(0.24, 0.02, 0.16, 14, 28, idx + 1),
          color: primaryColor,
          specular: 0.12,
          shininess: 10.0,
          pattern: 2,
          offset: [ox, oy, oz],
        });
      });
    }

    pushKatori(parts, [-0.44, 0.03, -0.34], [0.96, 0.95, 0.9], [[0.03, 0.02, [0.16, 0.14, 0.12]]]);
    pushKatori(parts, [0.42, 0.03, -0.32], secondaryColor, [[-0.02, 0.02, garnishColor]]);
  } else if (preset === 'thali-feast') {
    parts.push({
      geo: createRoundedTrayGeometry(1.92, 1.4, 0.06),
      color: [0.15, 0.39, 0.21],
      specular: 0.18,
      shininess: 16.0,
      pattern: 4,
      offset: [0, 0, 0],
    });
    // Central steamed rice mound + golden ghee well
    parts.push({
      geo: createFoodMoundGeometry(0.4, 0.05, 0.27, 16, 36, 2),
      color: primaryColor,
      specular: 0.14,
      shininess: 12.0,
      pattern: 2,
      offset: [0, 0.02, 0.18],
    });
    parts.push({
      geo: createSphereGeometry(0.11, 10, 16, 0.25),
      color: [0.94, 0.78, 0.26],
      specular: 0.55,
      shininess: 40.0,
      pattern: 0,
      offset: [0, 0.26, 0.18],
    });

    // 5 Katoris
    pushKatori(parts, [-0.62, 0.06, -0.26], [0.78, 0.36, 0.12]);
    pushKatori(parts, [-0.31, 0.06, -0.38], [0.86, 0.54, 0.18]);
    pushKatori(parts, [0.0, 0.06, -0.4], [0.95, 0.94, 0.89]);
    pushKatori(parts, [0.31, 0.06, -0.38], [0.32, 0.54, 0.24]);
    pushKatori(parts, [0.62, 0.06, -0.26], [0.94, 0.84, 0.56]);

    // Crisp papadum + sweet gulab jamun + mango pickle
    parts.push({
      geo: createFoodMoundGeometry(0.24, 0.05, 0.09, 10, 24, 5),
      color: [0.91, 0.79, 0.5],
      specular: 0.12,
      shininess: 8.0,
      pattern: 1,
      offset: [-0.56, 0.03, 0.24],
    });
    parts.push({
      geo: createSphereGeometry(0.09, 12, 16, 0.9),
      color: [0.54, 0.24, 0.1],
      specular: 0.45,
      shininess: 32.0,
      pattern: 0,
      offset: [0.56, 0.12, 0.22],
    });
    parts.push({
      geo: createFoodMoundGeometry(0.11, 0.05, 0.11, 8, 18, 4),
      color: [0.76, 0.18, 0.12],
      specular: 0.3,
      shininess: 22.0,
      pattern: 0,
      offset: [-0.34, 0.03, 0.36],
    });
  } else if (preset === 'pasta-noodles') {
    // 18 x 18 cm Stoneware Bowl
    parts.push({
      geo: createLatheGeometry(stonewareBowlProfile, 56),
      color: [0.91, 0.89, 0.84],
      specular: 0.26,
      shininess: 24.0,
      pattern: 0,
      offset: [0, 0, 0],
    });
    // Rich Pomodoro / sauce base mound
    parts.push({
      geo: createFoodMoundGeometry(0.71, 0.22, 0.38, 16, 40, 2),
      color: primaryColor,
      specular: 0.36,
      shininess: 28.0,
      pattern: 3,
      offset: [0, 0, 0],
    });
    // 14 Sculpted 3D Penne / Noodle pieces layered on top
    const penneCoords = [
      [-0.28, 0.36, 0.16, 0.4, 0.2],
      [0.18, 0.38, 0.24, -0.6, -0.15],
      [0.02, 0.43, -0.05, 0.9, 0.25],
      [-0.14, 0.41, -0.22, -0.3, 0.15],
      [0.28, 0.35, -0.14, 1.1, -0.2],
      [-0.38, 0.31, -0.08, 0.2, 0.3],
      [0.04, 0.44, 0.18, -1.1, 0.1],
      [-0.18, 0.42, 0.04, 1.4, -0.25],
      [0.14, 0.41, 0.04, 0.5, 0.3],
      [-0.04, 0.46, -0.12, -0.8, -0.18],
      [0.34, 0.32, 0.08, 0.2, 0.25],
      [-0.22, 0.34, 0.32, -1.3, 0.12],
      [0.2, 0.34, -0.3, 0.7, -0.15],
      [-0.08, 0.39, 0.28, 1.8, 0.2],
    ];
    penneCoords.forEach(([px, py, pz, ry, rz]) => {
      parts.push({
        geo: createCylinderGeometry(
          variant === 'noodles' ? 0.028 : 0.052,
          variant === 'noodles' ? 0.028 : 0.052,
          variant === 'noodles' ? 0.34 : 0.24,
          14
        ),
        color: secondaryColor,
        specular: 0.32,
        shininess: 24.0,
        pattern: 3,
        offset: [px, py, pz],
        rotY: ry,
        rotZ: rz,
      });
    });
    // Fresh basil leaves & cherry tomato halves
    [
      [-0.06, 0.5, 0.02, 0.3],
      [0.1, 0.48, -0.08, -0.9],
      [-0.18, 0.45, -0.06, 1.2],
      [0.05, 0.49, 0.14, 2.1],
    ].forEach(([bx, by, bz, ry]) => {
      parts.push({
        geo: createBoxGeometry(0.13, 0.016, 0.075),
        color: garnishColor,
        specular: 0.25,
        shininess: 20.0,
        pattern: 4,
        offset: [bx, by, bz],
        rotY: ry,
        rotZ: 0.22,
      });
    });
    [
      [0.22, 0.44, 0.12],
      [-0.22, 0.43, 0.12],
      [0.0, 0.47, -0.22],
    ].forEach(([tx, ty, tz]) => {
      parts.push({
        geo: createSphereGeometry(0.065, 10, 14, 0.75),
        color: [0.84, 0.18, 0.12],
        specular: 0.45,
        shininess: 34.0,
        pattern: 0,
        offset: [tx, ty, tz],
      });
    });
  } else if (preset === 'biryani-bowl') {
    parts.push({
      geo: createLatheGeometry(stonewareBowlProfile, 56),
      color: [0.89, 0.85, 0.78],
      specular: 0.3,
      shininess: 26.0,
      pattern: 0,
      offset: [0, 0, 0],
    });
    parts.push({
      geo: createFoodMoundGeometry(0.72, 0.24, 0.56, 20, 44, 4),
      color: primaryColor,
      specular: 0.18,
      shininess: 14.0,
      pattern: 5,
      offset: [0, 0, 0],
    });
    // Roasted cashews, paneer cubes & mint leaves on top
    [
      [-0.18, 0.51, 0.14, [0.95, 0.9, 0.76]],
      [0.2, 0.49, -0.1, [0.95, 0.9, 0.76]],
      [0.04, 0.55, 0.18, [0.95, 0.9, 0.76]],
    ].forEach(([px, py, pz, col]) => {
      parts.push({
        geo: createBoxGeometry(0.11, 0.08, 0.11),
        color: col,
        specular: 0.2,
        shininess: 16.0,
        pattern: 1,
        offset: [px, py, pz],
        rotY: px * 4,
      });
    });
    [
      [-0.05, 0.56, -0.08],
      [0.14, 0.53, 0.08],
      [-0.22, 0.48, -0.18],
    ].forEach(([cx, cy, cz]) => {
      parts.push({
        geo: createSphereGeometry(0.042, 8, 12, 0.55),
        color: [0.89, 0.74, 0.42],
        specular: 0.22,
        shininess: 18.0,
        pattern: 0,
        offset: [cx, cy, cz],
      });
    });
    [
      [0.0, 0.58, 0.0, 0.4],
      [-0.09, 0.56, 0.06, -0.7],
    ].forEach(([lx, ly, lz, ry]) => {
      parts.push({
        geo: createBoxGeometry(0.12, 0.015, 0.07),
        color: garnishColor,
        specular: 0.22,
        shininess: 18.0,
        pattern: 4,
        offset: [lx, ly, lz],
        rotY: ry,
        rotZ: 0.18,
      });
    });
  } else if (preset === 'curry-bowl') {
    parts.push({
      geo: createLatheGeometry(stonewareBowlProfile, 56),
      color: [0.91, 0.89, 0.84],
      specular: 0.28,
      shininess: 24.0,
      pattern: 0,
      offset: [0, 0, 0],
    });
    // Velvety gravy surface
    parts.push({
      geo: createFoodMoundGeometry(0.71, 0.26, 0.4, 18, 42, 3),
      color: primaryColor,
      specular: 0.35,
      shininess: 28.0,
      pattern: 3,
      offset: [0, 0, 0],
    });
    // Submerged paneer cubes / koftas + cream swirl ring + butter pat + coriander
    [
      [-0.22, 0.39, 0.16],
      [0.2, 0.39, 0.14],
      [0.06, 0.41, -0.2],
      [-0.18, 0.38, -0.16],
    ].forEach(([px, py, pz]) => {
      parts.push({
        geo: createBoxGeometry(0.14, 0.09, 0.14),
        color: secondaryColor,
        specular: 0.22,
        shininess: 18.0,
        pattern: 0,
        offset: [px, py, pz],
        rotY: px * 3,
      });
    });
    parts.push({
      geo: createTorusGeometry(0.24, 0.018, 28, 10),
      color: [0.98, 0.96, 0.92],
      specular: 0.25,
      shininess: 20.0,
      pattern: 0,
      offset: [0, 0.4, 0],
    });
    parts.push({
      geo: createBoxGeometry(0.11, 0.035, 0.11),
      color: [0.96, 0.84, 0.36],
      specular: 0.5,
      shininess: 36.0,
      pattern: 0,
      offset: [0, 0.42, 0],
      rotY: 0.5,
    });
    parts.push({
      geo: createBoxGeometry(0.12, 0.014, 0.07),
      color: garnishColor,
      specular: 0.2,
      shininess: 16.0,
      pattern: 4,
      offset: [0.06, 0.44, 0.05],
      rotY: 0.8,
      rotZ: 0.2,
    });
  } else if (preset === 'bread-platter') {
    parts.push({
      geo: createRoundedTrayGeometry(1.74, 1.32, 0.06),
      color: [0.22, 0.23, 0.21],
      specular: 0.22,
      shininess: 18.0,
      pattern: 0,
      offset: [0, 0, 0],
    });

    if (variant === 'tikka') {
      // Skewers with alternating paneer tikka cubes, green capsicum & red onion
      [-0.22, 0.22].forEach((oz, rowIdx) => {
        parts.push({
          geo: createCylinderGeometry(0.01, 0.01, 1.1, 10),
          color: [0.8, 0.82, 0.8],
          specular: 0.7,
          shininess: 50.0,
          pattern: 0,
          offset: [-0.1, 0.16, oz],
          rotY: 0.12 * (rowIdx === 0 ? 1 : -1),
        });
        [-0.36, -0.1, 0.16].forEach((ox) => {
          parts.push({
            geo: createBoxGeometry(0.15, 0.13, 0.15),
            color: primaryColor,
            specular: 0.28,
            shininess: 20.0,
            pattern: 1,
            offset: [ox - 0.08, 0.16, oz],
            rotY: ox * 2,
          });
        });
        [-0.23, 0.03].forEach((ox) => {
          parts.push({
            geo: createBoxGeometry(0.08, 0.11, 0.13),
            color: [0.2, 0.54, 0.22],
            specular: 0.24,
            shininess: 18.0,
            pattern: 0,
            offset: [ox - 0.08, 0.16, oz],
          });
        });
      });
    } else {
      // Layered folded tandoori naan / poori
      [
        [-0.2, 0.06, 0.08, 0.2],
        [-0.04, 0.11, -0.06, -0.25],
      ].forEach(([nx, ny, nz, ry]) => {
        parts.push({
          geo: createFoodMoundGeometry(0.46, 0.02, 0.14, 14, 34, 4),
          color: primaryColor,
          specular: 0.26,
          shininess: 22.0,
          pattern: 1,
          offset: [nx, ny, nz],
          rotY: ry,
        });
      });
      parts.push({
        geo: createBoxGeometry(0.12, 0.014, 0.06),
        color: secondaryColor,
        specular: 0.2,
        shininess: 16.0,
        pattern: 4,
        offset: [-0.06, 0.25, -0.04],
        rotY: 0.6,
      });
    }

    pushKatori(parts, [0.54, 0.05, -0.3], secondaryColor);
    // Lemon wedge
    parts.push({
      geo: createSphereGeometry(0.1, 10, 14, 0.6),
      color: garnishColor,
      specular: 0.3,
      shininess: 24.0,
      pattern: 0,
      offset: [0.54, 0.1, 0.28],
    });
  } else if (preset === 'dabara-cup') {
    const dabaraProfile = [
      [0.0, 0.0],
      [0.28, 0.0],
      [0.42, 0.14],
      [0.48, 0.24],
      [0.44, 0.24],
      [0.36, 0.14],
      [0.25, 0.04],
      [0.0, 0.04],
    ];
    const tumblerProfile = [
      [0.0, 0.04],
      [0.24, 0.04],
      [0.3, 0.65],
      [0.34, 0.7],
      [0.31, 0.7],
      [0.27, 0.64],
      [0.21, 0.08],
      [0.0, 0.08],
    ];
    parts.push({
      geo: createLatheGeometry(dabaraProfile, 48),
      color: [0.83, 0.65, 0.27],
      specular: 0.82,
      shininess: 60.0,
      pattern: 0,
      offset: [0, 0, 0],
    });
    parts.push({
      geo: createLatheGeometry(tumblerProfile, 48),
      color: [0.85, 0.67, 0.29],
      specular: 0.85,
      shininess: 64.0,
      pattern: 0,
      offset: [0, 0, 0],
    });
    parts.push({
      geo: createFoodMoundGeometry(0.27, 0.56, 0.66, 12, 32, 3),
      color: secondaryColor,
      specular: 0.22,
      shininess: 18.0,
      pattern: 2,
      offset: [0, 0, 0],
    });
    parts.push({
      geo: createTorusGeometry(0.18, 0.035, 24, 12),
      color: primaryColor,
      specular: 0.26,
      shininess: 20.0,
      pattern: 0,
      offset: [0, 0.6, 0],
    });
  } else if (preset === 'tall-glass') {
    const glassProfile = [
      [0.0, 0.0],
      [0.28, 0.0],
      [0.36, 0.92],
      [0.37, 0.95],
      [0.34, 0.95],
      [0.26, 0.08],
      [0.0, 0.08],
    ];
    parts.push({
      geo: createLatheGeometry(glassProfile, 48),
      color: [0.86, 0.91, 0.89],
      specular: 0.85,
      shininess: 72.0,
      pattern: 0,
      offset: [0, 0, 0],
    });
    parts.push({
      geo: createLatheGeometry([[0, 0.08], [0.25, 0.08], [0.32, 0.84], [0, 0.86]], 40),
      color: primaryColor,
      specular: 0.34,
      shininess: 26.0,
      pattern: 3,
      offset: [0, 0, 0],
    });
    // Ice cubes & mint garnish
    [
      [-0.08, 0.85, 0.06],
      [0.09, 0.86, -0.05],
    ].forEach(([ix, iy, iz]) => {
      parts.push({
        geo: createBoxGeometry(0.11, 0.1, 0.11),
        color: secondaryColor,
        specular: 0.75,
        shininess: 58.0,
        pattern: 0,
        offset: [ix, iy, iz],
        rotY: ix * 4,
      });
    });
    parts.push({
      geo: createBoxGeometry(0.12, 0.015, 0.07),
      color: garnishColor,
      specular: 0.25,
      shininess: 20.0,
      pattern: 4,
      offset: [0.16, 0.95, 0.08],
      rotY: 0.6,
      rotZ: 0.4,
    });
  } else if (preset === 'dessert-bowl') {
    const coupeProfile = [
      [0.0, 0.0],
      [0.32, 0.0],
      [0.12, 0.12],
      [0.12, 0.2],
      [0.54, 0.36],
      [0.64, 0.52],
      [0.6, 0.52],
      [0.5, 0.38],
      [0.15, 0.24],
      [0.0, 0.24],
    ];
    parts.push({
      geo: createLatheGeometry(coupeProfile, 48),
      color: [0.93, 0.91, 0.86],
      specular: 0.48,
      shininess: 36.0,
      pattern: 0,
      offset: [0, 0, 0],
    });

    if (variant === 'jamun') {
      parts.push({
        geo: createFoodMoundGeometry(0.5, 0.32, 0.39, 12, 32, 1),
        color: [0.85, 0.65, 0.26],
        specular: 0.55,
        shininess: 40.0,
        pattern: 0,
        offset: [0, 0, 0],
      });
      [
        [-0.16, 0.44, 0.1],
        [0.16, 0.44, 0.08],
        [0.0, 0.45, -0.14],
      ].forEach(([jx, jy, jz]) => {
        parts.push({
          geo: createSphereGeometry(0.13, 14, 20, 0.92),
          color: primaryColor,
          specular: 0.48,
          shininess: 34.0,
          pattern: 0,
          offset: [jx, jy, jz],
        });
      });
    } else {
      parts.push({
        geo: createFoodMoundGeometry(0.55, 0.34, 0.6, 18, 40, 2),
        color: primaryColor,
        specular: 0.28,
        shininess: 22.0,
        pattern: 2,
        offset: [0, 0, 0],
      });
    }

    // Roasted cashews & pistachio slivers
    [
      [-0.12, 0.58, 0.08],
      [0.14, 0.57, -0.06],
    ].forEach(([cx, cy, cz]) => {
      parts.push({
        geo: createSphereGeometry(0.045, 8, 12, 0.55),
        color: secondaryColor,
        specular: 0.25,
        shininess: 20.0,
        pattern: 0,
        offset: [cx, cy, cz],
      });
    });
    parts.push({
      geo: createBoxGeometry(0.08, 0.015, 0.035),
      color: garnishColor,
      specular: 0.2,
      shininess: 16.0,
      pattern: 0,
      offset: [0.02, 0.61, 0.02],
      rotY: 0.7,
    });
  }

  return parts;
}

const VERT_SRC = `
  attribute vec3 aPosition;
  attribute vec3 aNormal;
  attribute vec2 aTexCoord;

  uniform mat4 uModel;
  uniform mat4 uViewProj;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vTexCoord;

  void main() {
    vec4 worldPos = uModel * vec4(aPosition, 1.0);
    vWorldPos = worldPos.xyz;
    vNormal = mat3(uModel) * aNormal;
    vTexCoord = aTexCoord;
    gl_Position = uViewProj * worldPos;
  }
`;

const FRAG_SRC = `
  precision mediump float;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vTexCoord;

  uniform vec3 uColor;
  uniform float uSpecular;
  uniform float uShininess;
  uniform float uPattern;
  uniform float uIsShadow;
  uniform vec3 uCameraPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    if (uIsShadow > 0.5) {
      float dist = length(vTexCoord - vec2(0.5)) * 2.0;
      float alpha = smoothstep(1.0, 0.15, dist) * 0.28;
      gl_FragColor = vec4(uColor, alpha);
      return;
    }

    vec3 N = normalize(vNormal);
    vec3 V = normalize(uCameraPos - vWorldPos);
    vec3 baseCol = uColor;

    if (uPattern > 0.5 && uPattern < 1.5) {
      // Roasted / crispy crust mottling (Dosa, Vada, Naan, Tikka)
      float n = noise(vWorldPos.xz * 14.0) * 0.65 + noise(vWorldPos.xz * 32.0) * 0.35;
      vec3 toasted = uColor * 0.66;
      baseCol = mix(uColor, toasted, smoothstep(0.42, 0.84, n));
    } else if (uPattern >= 1.5 && uPattern < 2.5) {
      // Porous steamed / frothy surface (Idli, Coffee Foam)
      float n = noise(vWorldPos.xz * 42.0);
      baseCol = mix(uColor * 0.9, uColor * 1.04, n);
    } else if (uPattern >= 2.5 && uPattern < 3.5) {
      // Rich sauce / gravy / pasta sheen marbling
      float swirl = sin(vWorldPos.x * 11.0 + vWorldPos.z * 9.0 + noise(vWorldPos.xz * 8.0) * 3.0) * 0.5 + 0.5;
      baseCol = mix(uColor * 0.88, min(uColor * 1.12, vec3(1.0)), swirl * 0.45);
    } else if (uPattern >= 3.5 && uPattern < 4.5) {
      // Banana leaf / fresh herb vein ribs
      float rib = sin(vWorldPos.x * 36.0) * 0.5 + 0.5;
      baseCol = mix(uColor * 0.86, uColor * 1.08, rib * 0.4);
    } else if (uPattern >= 4.5) {
      // Multi-tone rice & spice grain speckles (Biryani, Masala)
      float grain = noise(vWorldPos.xz * 48.0);
      vec3 ivory = vec3(0.97, 0.95, 0.88);
      vec3 spice = uColor * 0.72;
      baseCol = mix(uColor, grain > 0.62 ? ivory : spice, 0.48);
    }

    // Studio 3-point lighting
    vec3 keyDir = normalize(vec3(2.2, 4.0, 2.5));
    vec3 fillDir = normalize(vec3(-2.8, 1.8, -1.6));
    vec3 rimDir = normalize(vec3(0.0, 2.0, -3.5));

    float keyDiff = max(dot(N, keyDir), 0.0);
    float fillDiff = max(dot(N, fillDir), 0.0);
    float hemi = 0.5 + 0.5 * N.y;

    vec3 halfKey = normalize(keyDir + V);
    float spec = pow(max(dot(N, halfKey), 0.0), uShininess) * uSpecular;

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0) * max(dot(N, rimDir) * 0.5 + 0.5, 0.0);

    vec3 ambient = baseCol * mix(vec3(0.3, 0.29, 0.26), vec3(0.45, 0.44, 0.42), hemi);
    vec3 diffuse = baseCol * (keyDiff * 0.65 + fillDiff * 0.22);
    vec3 specularCol = vec3(1.0, 0.97, 0.91) * spec;
    vec3 rimCol = vec3(0.86, 0.91, 0.82) * fresnel * 0.14;

    gl_FragColor = vec4(ambient + diffuse + specularCol + rimCol, 1.0);
  }
`;

function compileShader(gl, type, src) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function Dish3DViewer({ dish, compact = false }) {
  const canvasRef = useRef(null);
  const meta = useMemo(() => getDish3DMeta(dish), [dish]);

  const [autoRotate, setAutoRotate] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);
  const [darkStudio, setDarkStudio] = useState(false);
  const [activePresetView, setActivePresetView] = useState('angle');
  const [webglFailed, setWebglFailed] = useState(false);
  const [zoomDisplay, setZoomDisplay] = useState(100);

  const camRef = useRef({
    yaw: 0.45,
    pitch: 0.62,
    zoom: 1.0,
    targetPitch: 0.62,
    targetZoom: 1.0,
    velYaw: 0,
    velPitch: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  const stateRef = useRef({ autoRotate });
  stateRef.current = { autoRotate };

  const applyCameraPreset = (preset) => {
    setActivePresetView(preset);
    if (preset === 'top') {
      camRef.current.targetPitch = 1.38;
      camRef.current.targetZoom = 1.08;
    } else if (preset === 'side') {
      camRef.current.targetPitch = 0.24;
      camRef.current.targetZoom = 1.05;
    } else {
      camRef.current.targetPitch = 0.62;
      camRef.current.targetZoom = 1.0;
    }
  };

  const resetView = () => {
    setActivePresetView('angle');
    camRef.current.targetPitch = 0.62;
    camRef.current.targetZoom = 1.0;
    camRef.current.velYaw = 0;
    camRef.current.velPitch = 0;
    setZoomDisplay(100);
  };

  const adjustZoom = (delta) => {
    const next = Math.min(1.65, Math.max(0.68, camRef.current.targetZoom + delta));
    camRef.current.targetZoom = next;
    setZoomDisplay(Math.round(next * 100));
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);

    const loc = {
      aPosition: gl.getAttribLocation(program, 'aPosition'),
      aNormal: gl.getAttribLocation(program, 'aNormal'),
      aTexCoord: gl.getAttribLocation(program, 'aTexCoord'),
      uModel: gl.getUniformLocation(program, 'uModel'),
      uViewProj: gl.getUniformLocation(program, 'uViewProj'),
      uColor: gl.getUniformLocation(program, 'uColor'),
      uSpecular: gl.getUniformLocation(program, 'uSpecular'),
      uShininess: gl.getUniformLocation(program, 'uShininess'),
      uPattern: gl.getUniformLocation(program, 'uPattern'),
      uIsShadow: gl.getUniformLocation(program, 'uIsShadow'),
      uCameraPos: gl.getUniformLocation(program, 'uCameraPos'),
    };

    const parts = buildDishParts(meta);
    const gpuParts = parts.map((p) => {
      const posBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, p.geo.positions, gl.STATIC_DRAW);

      const normBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
      gl.bufferData(gl.ARRAY_BUFFER, p.geo.normals, gl.STATIC_DRAW);

      const uvBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
      gl.bufferData(gl.ARRAY_BUFFER, p.geo.uvs, gl.STATIC_DRAW);

      const idxBuf = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, p.geo.indices, gl.STATIC_DRAW);

      return { ...p, posBuf, normBuf, uvBuf, idxBuf, count: p.geo.indices.length };
    });

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w > 0 && h > 0 && (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr))) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      resize();

      const cam = camRef.current;
      if (!cam.dragging) {
        if (stateRef.current.autoRotate) {
          cam.yaw += dt * 0.42;
        } else {
          cam.yaw += cam.velYaw;
          cam.velYaw *= 0.92;
        }
        cam.pitch += (cam.targetPitch - cam.pitch) * 0.12 + cam.velPitch;
        cam.velPitch *= 0.88;
        cam.pitch = Math.max(0.16, Math.min(1.42, cam.pitch));
        cam.zoom += (cam.targetZoom - cam.zoom) * 0.14;
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const aspect = canvas.width / Math.max(1, canvas.height);
      const proj = mat4Perspective(Math.PI / 5.2, aspect, 0.1, 30);

      const dist = 3.25 / cam.zoom;
      const camY = Math.sin(cam.pitch) * dist;
      const camHoriz = Math.cos(cam.pitch) * dist;
      const camX = Math.sin(cam.yaw) * camHoriz;
      const camZ = Math.cos(cam.yaw) * camHoriz;

      let view = mat4Translate(0, -0.14, -dist);
      view = mat4Multiply(view, mat4RotateX(cam.pitch));
      view = mat4Multiply(view, mat4RotateY(-cam.yaw));

      const viewProj = mat4Multiply(proj, view);

      gl.useProgram(program);
      gl.uniformMatrix4fv(loc.uViewProj, false, viewProj);
      gl.uniform3f(loc.uCameraPos, camX, camY, camZ);

      gpuParts.forEach((p) => {
        let model = mat4Translate(p.offset[0], p.offset[1], p.offset[2]);
        if (p.rotY) model = mat4Multiply(model, mat4RotateY(p.rotY));
        if (p.rotZ) model = mat4Multiply(model, mat4RotateZ(p.rotZ));

        gl.uniformMatrix4fv(loc.uModel, false, model);
        gl.uniform3f(loc.uColor, p.color[0], p.color[1], p.color[2]);
        gl.uniform1f(loc.uSpecular, p.specular);
        gl.uniform1f(loc.uShininess, p.shininess);
        gl.uniform1f(loc.uPattern, p.pattern || 0);
        gl.uniform1f(loc.uIsShadow, p.isShadow || 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, p.posBuf);
        gl.enableVertexAttribArray(loc.aPosition);
        gl.vertexAttribPointer(loc.aPosition, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, p.normBuf);
        gl.enableVertexAttribArray(loc.aNormal);
        gl.vertexAttribPointer(loc.aNormal, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, p.uvBuf);
        gl.enableVertexAttribArray(loc.aTexCoord);
        gl.vertexAttribPointer(loc.aTexCoord, 2, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.idxBuf);
        gl.drawElements(gl.TRIANGLES, p.count, gl.UNSIGNED_SHORT, 0);
      });

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      gpuParts.forEach((p) => {
        gl.deleteBuffer(p.posBuf);
        gl.deleteBuffer(p.normBuf);
        gl.deleteBuffer(p.uvBuf);
        gl.deleteBuffer(p.idxBuf);
      });
      gl.deleteProgram(program);
    };
  }, [meta]);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    camRef.current.dragging = true;
    camRef.current.lastX = e.clientX;
    camRef.current.lastY = e.clientY;
    camRef.current.velYaw = 0;
    camRef.current.velPitch = 0;
  };

  const handlePointerMove = (e) => {
    const cam = camRef.current;
    if (!cam.dragging) return;
    const dx = e.clientX - cam.lastX;
    const dy = e.clientY - cam.lastY;
    cam.lastX = e.clientX;
    cam.lastY = e.clientY;
    cam.yaw -= dx * 0.011;
    cam.pitch = Math.max(0.16, Math.min(1.42, cam.pitch + dy * 0.008));
    cam.targetPitch = cam.pitch;
    cam.velYaw = -dx * 0.004;
    cam.velPitch = dy * 0.002;
  };

  const handlePointerUp = () => {
    camRef.current.dragging = false;
  };

  const handleWheel = (e) => {
    e.preventDefault();
    adjustZoom(e.deltaY > 0 ? -0.08 : 0.08);
  };

  return (
    <div
      className={`relative w-full ${
        compact ? 'h-64' : 'h-72 sm:h-80'
      } select-none overflow-hidden transition-colors duration-300 ${
        darkStudio
          ? 'bg-[radial-gradient(circle_at_50%_42%,#7a1013_0%,#3d0406_75%,#071f15_100%)] text-white'
          : 'bg-[radial-gradient(circle_at_50%_42%,#ffffff_0%,#ffffff_62%,#e8e4d4_100%)] text-[#151815]'
      }`}
    >
      {/* Subtle 3D Grid Floor Ring */}
      {showDimensions && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className={`w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-dashed transition-opacity ${
              darkStudio ? 'border-[#f7eaea]/25' : 'border-[#650709]/20'
            }`}
            style={{ transform: 'rotateX(66deg) translateY(34px)' }}
          />
        </div>
      )}

      {webglFailed ? (
        <div className="w-full h-full flex items-center justify-center p-6">
          <div
            className="w-44 h-44 rounded-full overflow-hidden shadow-2xl border-4 border-[#ffffff] transition-transform duration-300"
            style={{ transform: `perspective(700px) rotateX(22deg) scale(${zoomDisplay / 100})` }}
          >
            <img loading="lazy" decoding="async" src={dish?.image} alt={dish?.name} className="w-full h-full object-cover" />
          </div>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onWheel={handleWheel}
          aria-label={`Interactive 360 degree 3D view of ${dish?.name}`}
          className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
        />
      )}

      {/* Top Left Badge */}
      <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase backdrop-blur-sm border ${
            darkStudio
              ? 'bg-[#3d0406]/75 text-[#f7eaea] border-[#c69b52]/40'
              : 'bg-[#ffffff]/85 text-[#650709] border-[#650709]/15'
          }`}
        >
          <Move3d className="w-3.5 h-3.5 text-[#c69b52]" />
          <span>360° 3D Dish</span>
        </span>
        <span
          className={`hidden sm:inline-block text-[10px] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm ${
            darkStudio ? 'bg-black/30 text-[#d5e1d2]' : 'bg-[#ffffff]/70 text-[#5c5f58]'
          }`}
        >
          Drag to rotate · Scroll to zoom
        </span>
      </div>

      {/* Dimension & Scale Spec Callout */}
      {showDimensions && (
        <div className="absolute bottom-14 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div
            className={`px-2.5 py-1 rounded-xl text-[10px] font-semibold backdrop-blur-sm border ${
              darkStudio
                ? 'bg-[#3d0406]/80 text-[#fbf3f3] border-[#c69b52]/35'
                : 'bg-[#ffffff]/90 text-[#650709] border-[#650709]/15 shadow-xs'
            }`}
          >
            <span className="opacity-75">Vessel:</span> {meta.vessel}
          </div>
          <div
            className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold backdrop-blur-sm border ${
              darkStudio
                ? 'bg-[#3d0406]/80 text-[#e6d4ad] border-[#c69b52]/35'
                : 'bg-[#ffffff]/90 text-[#7a5620] border-[#c69b52]/35 shadow-xs'
            }`}
          >
            Footprint: {meta.dimensions}
          </div>
        </div>
      )}

      {/* Bottom Interactive Control Bar */}
      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
        <div
          className={`inline-flex items-center p-0.5 rounded-full backdrop-blur-sm border text-[10px] font-semibold ${
            darkStudio
              ? 'bg-[#3d0406]/80 border-white/15 text-[#f7eaea]'
              : 'bg-[#ffffff]/90 border-[#650709]/15 text-[#6d4b4d]'
          }`}
        >
          {[
            { id: 'angle', label: '3D Angle' },
            { id: 'top', label: 'Top' },
            { id: 'side', label: 'Side' },
          ].map((view) => (
            <button
              key={view.id}
              type="button"
              onClick={() => applyCameraPreset(view.id)}
              className={`px-2.5 py-1 rounded-full transition-colors ${
                activePresetView === view.id
                  ? 'bg-[#650709] text-white'
                  : 'hover:text-[#650709]'
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>

        <div
          className={`inline-flex items-center gap-1 p-1 rounded-full backdrop-blur-sm border ${
            darkStudio
              ? 'bg-[#3d0406]/80 border-white/15 text-[#f7eaea]'
              : 'bg-[#ffffff]/90 border-[#650709]/15 text-[#650709]'
          }`}
        >
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            title={autoRotate ? 'Pause rotation' : 'Auto-rotate'}
            aria-label={autoRotate ? 'Pause rotation' : 'Auto-rotate'}
            className={`p-1.5 rounded-full transition-colors ${
              autoRotate ? 'bg-[#650709] text-white' : 'hover:bg-[#f7eaea]/50'
            }`}
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <RotateCw className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setShowDimensions((prev) => !prev)}
            title="Toggle metric dimensions"
            aria-label="Toggle metric dimensions"
            className={`p-1.5 rounded-full transition-colors ${
              showDimensions ? 'bg-[#f3ebd8] text-[#7a5620]' : 'hover:bg-[#f7eaea]/50'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => adjustZoom(0.15)}
            title="Zoom in"
            aria-label="Zoom in"
            className="p-1.5 rounded-full hover:bg-[#f7eaea]/50 transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => adjustZoom(-0.15)}
            title="Zoom out"
            aria-label="Zoom out"
            className="p-1.5 rounded-full hover:bg-[#f7eaea]/50 transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setDarkStudio((prev) => !prev)}
            title="Switch studio lighting"
            aria-label="Switch studio lighting"
            className="p-1.5 rounded-full hover:bg-[#f7eaea]/50 transition-colors"
          >
            {darkStudio ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={resetView}
            title="Reset 3D camera"
            aria-label="Reset 3D camera"
            className="p-1.5 rounded-full hover:bg-[#f7eaea]/50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
