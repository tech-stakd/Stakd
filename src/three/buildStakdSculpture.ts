import * as THREE from 'three';
import { createSculptureTextures } from './proceduralTextures';

export interface StakdSculptureHandle {
  root: THREE.Group;
  layers: THREE.Group[];
  dispose: () => void;
}

function createChamferedPlateShape(width: number, depth: number, radius: number): THREE.Shape {
  const hw = width / 2;
  const hd = depth / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + radius, -hd);
  shape.lineTo(hw - radius, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + radius);
  shape.lineTo(hw, hd - radius);
  shape.quadraticCurveTo(hw, hd, hw - radius, hd);
  shape.lineTo(-hw + radius, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - radius);
  shape.lineTo(-hw, -hd + radius);
  shape.quadraticCurveTo(-hw, -hd, -hw + radius, -hd);
  return shape;
}

/**
 * Precision-machined architectural digital monolith using the six-color metallic palette:
 * Obsidian Black (#0B0D10), Titanium Slate (#1C222B), Graphite (#303740),
 * Steel Blue (#3D5A80), Metallic Silver (#8895A5), and Platinum (#B8C2CC).
 * Zero white, zero neon, zero glow strips, zero bloom.
 */
export function buildStakdSculpture(maxAnisotropy: number): StakdSculptureHandle {
  const root = new THREE.Group();
  const textures = createSculptureTextures(maxAnisotropy);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const plateW = 3.25;
  const plateD = 2.14;
  const plateThickness = 0.088;
  const bevel = 0.022;

  const plateShape = createChamferedPlateShape(plateW, plateD, 0.09);
  const chassisGeo = new THREE.ExtrudeGeometry(plateShape, {
    depth: plateThickness,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 6,
  });
  chassisGeo.rotateX(Math.PI / 2);
  chassisGeo.translate(0, plateThickness / 2, 0);
  geometries.push(chassisGeo);

  const longRailGeo = new THREE.BoxGeometry(plateW * 0.9, 0.016, 0.018);
  const shortRailGeo = new THREE.BoxGeometry(0.018, 0.016, plateD * 0.84);
  geometries.push(longRailGeo, shortRailGeo);

  const screenGeo = new THREE.PlaneGeometry(plateW * 0.94, plateD * 0.94);
  screenGeo.rotateX(-Math.PI / 2);
  geometries.push(screenGeo);

  const glassCapGeo = new THREE.PlaneGeometry(plateW * 0.975, plateD * 0.975);
  glassCapGeo.rotateX(-Math.PI / 2);
  geometries.push(glassCapGeo);

  const dowelGeo = new THREE.CylinderGeometry(0.028, 0.028, plateThickness + bevel * 1.4, 14);
  geometries.push(dowelGeo);

  // Materials — machined Titanium/Graphite chassis, brushed Metallic Silver rails, subtle Steel Blue datum inlay
  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x1c222b,
    metalness: 0.48,
    roughness: 0.52,
    bumpMap: textures.brushedBump,
    bumpScale: 0.007,
  });
  materials.push(chassisMat);

  const silverMat = new THREE.MeshStandardMaterial({
    color: 0x8895a5,
    metalness: 0.9,
    roughness: 0.24,
    bumpMap: textures.brushedBump,
    bumpScale: 0.005,
  });
  materials.push(silverMat);

  const steelBlueMat = new THREE.MeshStandardMaterial({
    color: 0x3d5a80,
    metalness: 0.72,
    roughness: 0.3,
    bumpMap: textures.brushedBump,
    bumpScale: 0.004,
  });
  materials.push(steelBlueMat);

  const titaniumGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x303740,
    metalness: 0.1,
    roughness: 0.16,
    clearcoat: 0.85,
    clearcoatRoughness: 0.18,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
  });
  materials.push(titaniumGlassMat);

  const layers: THREE.Group[] = [];

  for (let i = 0; i < 4; i++) {
    const layerGroup = new THREE.Group();
    layerGroup.name = `stakd_monolith_layer_${i}`;

    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    layerGroup.add(chassis);

    // Metallic Silver perimeter edge rails; subtle Steel Blue front accent on top plate
    const frontRail = new THREE.Mesh(longRailGeo, i === 3 ? steelBlueMat : silverMat);
    frontRail.position.set(0, 0.006, plateD / 2 + bevel * 0.8);
    layerGroup.add(frontRail);

    const backRail = new THREE.Mesh(longRailGeo, silverMat);
    backRail.position.set(0, 0.006, -(plateD / 2 + bevel * 0.8));
    layerGroup.add(backRail);

    const leftRail = new THREE.Mesh(shortRailGeo, silverMat);
    leftRail.position.set(-(plateW / 2 + bevel * 0.8), 0.006, 0);
    layerGroup.add(leftRail);

    const rightRail = new THREE.Mesh(shortRailGeo, silverMat);
    rightRail.position.set(plateW / 2 + bevel * 0.8, 0.006, 0);
    layerGroup.add(rightRail);

    // Recessed etched schematic face (texture carries exact 6-color palette; neutral tint omitted)
    const screenMat = new THREE.MeshStandardMaterial({
      map: textures.topMaps[i],
      metalness: 0.18,
      roughness: 0.36,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    materials.push(screenMat);

    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.set(0, plateThickness / 2 + bevel + 0.003, 0);
    layerGroup.add(screen);

    // Smoked Titanium/Graphite optical glass cover
    const glassCap = new THREE.Mesh(glassCapGeo, titaniumGlassMat);
    glassCap.position.set(0, plateThickness / 2 + bevel + 0.011, 0);
    glassCap.renderOrder = 2 + i;
    layerGroup.add(glassCap);

    // Precision machined corner dowels
    const pinPositions: [number, number][] = [
      [-plateW / 2 + 0.13, -plateD / 2 + 0.13],
      [plateW / 2 - 0.13, -plateD / 2 + 0.13],
      [-plateW / 2 + 0.13, plateD / 2 - 0.13],
      [plateW / 2 - 0.13, plateD / 2 - 0.13],
    ];
    for (const [px, pz] of pinPositions) {
      const dowel = new THREE.Mesh(dowelGeo, silverMat);
      dowel.position.set(px, 0, pz);
      layerGroup.add(dowel);
    }

    root.add(layerGroup);
    layers.push(layerGroup);
  }

  // Soft grounding shadow beneath the monolith
  const shadowGeo = new THREE.PlaneGeometry(4.9, 3.6);
  shadowGeo.rotateX(-Math.PI / 2);
  geometries.push(shadowGeo);

  const shadowMat = new THREE.MeshBasicMaterial({
    map: textures.contactShadow,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
  });
  materials.push(shadowMat);

  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.position.y = -1.48;
  root.add(shadowPlane);

  return {
    root,
    layers,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.dispose();
    },
  };
}
