"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { AdvancedExperimentId, AdvancedParameters } from "@/lib/physics-advanced-engine.mjs";

type Props = {
  experiment: AdvancedExperimentId;
  params: AdvancedParameters;
  elapsed: number;
  running: boolean;
};

type SceneRuntime = {
  update: (time: number, params: AdvancedParameters) => void;
};

function colorMaterial(color: number, roughness = 0.42, metalness = 0.08, transparent = false) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, transparent, opacity: transparent ? 0.34 : 1, side: transparent ? THREE.DoubleSide : THREE.FrontSide });
}

function createPhysicsScene(scene: THREE.Scene, experiment: AdvancedExperimentId, params: AdvancedParameters): SceneRuntime {
  const world = new THREE.Group();
  scene.add(world);
  const mat = (color: number, roughness = 0.42, metalness = 0.08, transparent = false) => colorMaterial(color, roughness, metalness, transparent);
  const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material, position: [number, number, number], parent: THREE.Object3D = world) => {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(...position);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  };
  const line = (points: THREE.Vector3[], color = 0x334155, opacity = 1, parent: THREE.Object3D = world) => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity });
    const object = new THREE.Line(geometry, material);
    parent.add(object);
    return object;
  };
  const tube = (curve: THREE.Curve<THREE.Vector3>, radius: number, color: number, segments = 100) =>
    mesh(new THREE.TubeGeometry(curve, segments, radius, 8, false), mat(color, 0.3, 0.62), [0, 0, 0]);
  const sphere = (radius: number, color: number, position: [number, number, number]) =>
    mesh(new THREE.SphereGeometry(radius, 32, 22), mat(color, 0.22, 0.22), position);
  const box = (size: [number, number, number], color: number, position: [number, number, number], transparent = false) =>
    mesh(new THREE.BoxGeometry(...size), mat(color, 0.34, 0.12, transparent), position);

  let update: SceneRuntime["update"] = () => {};

  if (experiment === "coaster") {
    const points = [
      new THREE.Vector3(-4.1, 2.9, 0), new THREE.Vector3(-3.25, 2.25, 0),
      new THREE.Vector3(-2.1, 0.65, 0), new THREE.Vector3(-0.5, -0.1, 0),
      new THREE.Vector3(0.9, 0.55, 0), new THREE.Vector3(2.05, 1.85, 0),
      new THREE.Vector3(3.1, 0.35, 0), new THREE.Vector3(4.1, -0.45, 0)
    ];
    const track = new THREE.CatmullRomCurve3(points);
    tube(track, 0.07, 0x2563eb, 160);
    const railOffset = 0.13;
    const railA = points.map((point) => new THREE.Vector3(point.x, point.y, point.z + railOffset));
    const railB = points.map((point) => new THREE.Vector3(point.x, point.y, point.z - railOffset));
    tube(new THREE.CatmullRomCurve3(railA), 0.035, 0xf59e0b, 160);
    tube(new THREE.CatmullRomCurve3(railB), 0.035, 0xf59e0b, 160);
    for (let i = 0; i <= 12; i += 1) {
      const point = track.getPointAt(i / 12);
      const supportHeight = Math.max(0.16, point.y + 2.05);
      for (const z of [-0.27, 0.27]) {
        box([0.075, supportHeight, 0.075], 0x64748b, [point.x, (point.y - 2.05) / 2, z]);
      }
    }

    // A single rigid cart keeps the chassis, cabin and all four wheels aligned
    // with the local tangent of the track, rather than floating decorative parts.
    const car = new THREE.Group();
    world.add(car);
    mesh(new THREE.BoxGeometry(0.84, 0.24, 0.62), mat(0x0f766e, 0.3, 0.28), [0, 0, 0], car);
    mesh(new THREE.BoxGeometry(0.43, 0.25, 0.5), mat(0xf97316, 0.24, 0.12), [-0.03, 0.22, 0], car);
    mesh(new THREE.BoxGeometry(0.48, 0.035, 0.54), mat(0x7dd3fc, 0.18, 0.1, true), [-0.03, 0.36, 0], car);
    const cartWheels: THREE.Mesh[] = [];
    for (const x of [-0.27, 0.27]) {
      for (const z of [-0.13, 0.13]) {
        const wheel = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.12, 24), mat(0x0f172a, 0.35, 0.12), [x, -0.15, z], car);
        wheel.rotation.x = Math.PI / 2;
        cartWheels.push(wheel);
      }
    }
    update = (time) => {
      const progress = THREE.MathUtils.clamp(time / 12, 0, 1);
      const p = track.getPointAt(progress);
      const tangent = track.getTangentAt(progress);
      car.position.set(p.x, p.y + 0.34, p.z);
      car.rotation.set(0, 0, Math.atan2(tangent.y, tangent.x));
      cartWheels.forEach((wheel) => { wheel.rotation.x = Math.PI / 2; });
    };
  } else if (experiment === "orbit") {
    // One visible planet with a separate thin atmosphere; concentric opaque
    // spheres previously hid the yellow body completely.
    sphere(1.25, 0x2563eb, [0, 0, 0]);
    const atmosphere = mesh(new THREE.SphereGeometry(1.34, 36, 28), mat(0x38bdf8, 0.2, 0.05, true), [0, 0, 0]);
    atmosphere.scale.set(1.01, 1.01, 1.01);
    const orbit = mesh(new THREE.TorusGeometry(3.3, 0.025, 8, 120), mat(0x38bdf8, 0.3, 0.4), [0, 0, 0]);
    orbit.rotation.x = Math.PI / 2;
    const satellite = new THREE.Group();
    world.add(satellite);
    mesh(new THREE.BoxGeometry(0.45, 0.22, 0.35), mat(0x64748b, 0.25, 0.75), [0, 0, 0], satellite);
    const panelA = box([0.48, 0.04, 0.5], 0x0284c7, [-0.58, 0, 0], false); satellite.add(panelA);
    const panelB = box([0.48, 0.04, 0.5], 0x0284c7, [0.58, 0, 0], false); satellite.add(panelB);
    update = (time) => {
      const angle = (time / 12) * Math.PI * 2;
      satellite.position.set(Math.cos(angle) * 3.3, 0, Math.sin(angle) * 3.3);
      satellite.rotation.y = -angle;
    };
  } else if (experiment === "torque") {
    const pivot = sphere(0.25, 0xf59e0b, [0, 0, 0]);
    const axle = mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.1, 24), mat(0x475569, 0.25, 0.8), [0, 0, 0]);
    const rotor = new THREE.Group();
    world.add(rotor);
    // The disk is horizontal (cylinder axis Y); the rim is rotated into the
    // same XZ plane. All moving parts are true children of the rotor group.
    const disk = mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.18, 64), mat(0x0ea5e9, 0.28, 0.36), [0, 0.12, 0], rotor);
    const rim = mesh(new THREE.TorusGeometry(1.05, 0.055, 10, 64), mat(0x7c3aed, 0.24, 0.5), [0, 0.12, 0], rotor);
    rim.rotation.x = Math.PI / 2;
    mesh(new THREE.BoxGeometry(2.5, 0.13, 0.15), mat(0xf97316, 0.34, 0.12), [1.25, 0.24, 0], rotor);
    mesh(new THREE.SphereGeometry(0.16, 28, 20), mat(0x22c55e, 0.22, 0.12), [2.5, 0.24, 0], rotor);
    update = (time, next) => {
      const radius = Math.max(0.05, Number(next.radius));
      const inertiaFactor = next.body === "hoop" ? 1 : 0.5;
      const angularAcceleration = Number(next.force) * radius * Math.sin(Number(next.angle) * Math.PI / 180) /
        Math.max(0.1, Number(next.mass) * radius ** 2 * inertiaFactor);
      const angle = angularAcceleration * time * time * 0.25;
      rotor.rotation.y = angle;
    };
  } else if (experiment === "buoyancy") {
    box([3.6, 2.8, 2.4], 0x93c5fd, [0, 0, 0], true);
    const surfaceY = 0.5;
    box([3.45, 0.035, 2.25], 0x38bdf8, [0, surfaceY, 0], true);
    const water = box([3.45, 1.85, 2.25], 0x60a5fa, [0, -0.425, 0], true);
    water.material = mat(0x38bdf8, 0.08, 0.05, true);
    const bodyHeight = 0.9;
    const body = mesh(new THREE.BoxGeometry(bodyHeight, bodyHeight, bodyHeight), mat(0xf97316, 0.28, 0.12), [0, surfaceY, 0]);
    mesh(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.6, 2.8, 2.4)), new THREE.LineBasicMaterial({color:0x334155}), [0,0,0]);
    update = (_time, next) => {
      const submergedFraction = THREE.MathUtils.clamp(Number(next.objectDensity) / Math.max(1, Number(next.fluidDensity)), 0.05, 1);
      // For a floating cube, its centre is at surface + half-height - submerged depth.
      body.position.y = surfaceY + bodyHeight / 2 - submergedFraction * bodyHeight;
    };
  } else if (experiment === "hydraulic") {
    box([3.6, 0.55, 1.2], 0x38bdf8, [0, -0.4, 0], true);
    mesh(new THREE.CylinderGeometry(0.38, 0.38, 2.2, 32, 1, true), mat(0x64748b, 0.32, 0.6), [-1.25, 0.15, 0]);
    mesh(new THREE.CylinderGeometry(0.68, 0.68, 2.2, 32, 1, true), mat(0x64748b, 0.32, 0.6), [1.25, 0.15, 0]);
    const piston1 = box([0.75, 0.16, 0.75], 0xf97316, [-1.25, 0.95, 0]);
    const piston2 = box([1.35, 0.16, 1.35], 0x22c55e, [1.25, 0.95, 0]);
    line([new THREE.Vector3(-1.25, -0.85, 0), new THREE.Vector3(-1.25, -1.1, 0), new THREE.Vector3(1.25, -1.1, 0), new THREE.Vector3(1.25, -0.85, 0)], 0x0ea5e9, 0.9);
    update = (_time, next) => {
      const inputTravel = THREE.MathUtils.clamp(Number(next.inputDistance), 0, 0.55);
      const areaRatio = Number(next.smallArea) / Math.max(0.0001, Number(next.largeArea));
      // Volume conservation: the small input piston descends while the larger
      // output piston rises by the inverse area ratio.
      piston1.position.y = 0.95 - inputTravel;
      piston2.position.y = 0.95 + THREE.MathUtils.clamp(inputTravel * areaRatio, 0, 0.28);
    };
  } else if (experiment === "gas") {
    box([4.2, 3.1, 2.2], 0x38bdf8, [0, 0, 0], true);
    const particles = Array.from({ length: 48 }, (_, index) => {
      const phase = index * 1.73;
      const origin = new THREE.Vector3(
        Math.sin(index * 2.399) * 1.55,
        Math.cos(index * 1.713) * 1.12,
        Math.sin(index * 1.137) * 0.78
      );
      const particle = sphere(0.07 + (index % 3) * 0.012, index % 3 === 0 ? 0xf97316 : 0x2563eb, [origin.x, origin.y, origin.z]);
      return { particle, phase, origin };
    });
    update = (time, next) => {
      const scale = Math.sqrt(Number(next.temperature) / 320);
      particles.forEach(({particle, phase, origin}) => {
        const t = time * 2.1 * scale + phase;
        particle.position.set(
          origin.x + Math.sin(t * 1.11) * 0.18 * scale,
          origin.y + Math.cos(t * 0.93) * 0.18 * scale,
          origin.z + Math.sin(t * 0.77) * 0.14 * scale
        );
        particle.position.clamp(new THREE.Vector3(-1.8, -1.25, -0.9), new THREE.Vector3(1.8, 1.25, 0.9));
      });
    };
  } else if (experiment === "thermo") {
    mesh(new THREE.CylinderGeometry(1.05, 1.05, 3.4, 48, 1, true), mat(0x64748b, 0.22, 0.6, true), [0, 0, 0]);
    mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.16, 48), mat(0x475569, 0.3, 0.8), [0, -1.72, 0]);
    const piston = mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.18, 48), mat(0xf97316, 0.32, 0.48), [0, 0.65, 0]);
    const particles = Array.from({length:22},(_,i)=>({
      mesh: sphere(0.07,0xf59e0b,[(Math.sin(i*2.4))*0.7,-1.4+(i%7)*0.18,Math.cos(i*1.7)*0.7]),
      phase: i * 0.19,
      x: Math.sin(i*2.4)*0.7,
      z: Math.cos(i*1.7)*0.7
    }));
    update = (time, next) => {
      const u = THREE.MathUtils.clamp(time / 12, 0, 1);
      const startVolume = Math.max(0.001, Number(next.startVolume));
      const volumeRatio = (startVolume + (Number(next.endVolume) - startVolume) * u) / startVolume;
      // Expanding gas lifts the piston; compression pushes it down.
      piston.position.y = THREE.MathUtils.clamp(0.65 + (volumeRatio - 1) * 0.24, -0.2, 1.35);
      const gasHeight = Math.max(0.22, piston.position.y - 0.18 + 1.45);
      particles.forEach(({mesh: particle, phase, x, z}) => {
        const normalized = ((phase + time * 0.34) % gasHeight + gasHeight) % gasHeight;
        particle.position.set(x, -1.45 + normalized, z);
      });
    };
  } else if (experiment === "interference") {
    const sourceA = sphere(0.22, 0x22c55e, [-1.6, 0, 0]);
    const sourceB = sphere(0.22, 0xf97316, [1.6, 0, 0]);
    const geometry = new THREE.PlaneGeometry(5.5, 4.2, 64, 48);
    geometry.rotateX(-Math.PI / 2);
    const surface = mesh(geometry, new THREE.MeshStandardMaterial({color:0x38bdf8, roughness:0.32, metalness:0.08, side:THREE.DoubleSide, wireframe:false}), [0, -0.7, -1.7]);
    const positions = geometry.getAttribute("position") as THREE.BufferAttribute;
    const baseY = Array.from({length:positions.count},(_,i)=>positions.getY(i));
    update = (time, next) => {
      const wavelength = Number(next.wavelength) / 550;
      const d = Number(next.separation);
      for (let i = 0; i < positions.count; i += 1) {
        const x = positions.getX(i);
        const z = positions.getZ(i);
        const r1 = Math.hypot(x + d, z + 1.5);
        const r2 = Math.hypot(x - d, z + 1.5);
        const phase = ((r1 - r2) / Math.max(0.2, wavelength)) * Math.PI * 2 - time * 2.5;
        positions.setY(i, baseY[i] + Math.sin(phase) * 0.22);
      }
      positions.needsUpdate = true;
      geometry.computeVertexNormals();
    };
  } else if (experiment === "doppler") {
    const source = sphere(0.34, 0xf97316, [-2.6, 0.2, 0]);
    const observer = sphere(0.28, 0x2563eb, [2.6, 0.2, 0]);
    const rings = Array.from({length:7},(_,i)=>{
      const ring = mesh(new THREE.TorusGeometry(0.8,0.025,8,48),mat(i%2?0x0ea5e9:0x8b5cf6,0.25,0.35),[0,0.2,0]);
      ring.rotation.y = Math.PI/2;
      return ring;
    });
    update = (time, next) => {
      const speed = THREE.MathUtils.clamp(Number(next.sourceSpeed)/343,-0.3,0.3);
      source.position.x = -2.6 + speed * time * 2.6;
      rings.forEach((ring,index)=>{
        const pulse = ((time*0.32 + index/7)%1);
        const radius = 0.35 + pulse * 2.8;
        ring.scale.setScalar(radius / 0.8);
        ring.position.set(source.position.x - pulse * 1.15,0.2,0);
      });
    };
  } else if (experiment === "optics") {
    box([7.2,0.12,0.24],0x64748b,[0,-0.3,0]);
    const lens = mesh(new THREE.SphereGeometry(0.85,40,32),mat(0x67e8f9,0.08,0.03,true),[0,0.5,0]);
    lens.scale.set(0.34,1.35,1.0);
    const objectPole = line([new THREE.Vector3(-1.2,-0.3,0),new THREE.Vector3(-1.2,0.5,0)],0xf97316,1);
    const objectTip = sphere(0.1,0xf97316,[-1.2,0.5,0]);
    const imageLine = line([new THREE.Vector3(1.2,-0.3,0),new THREE.Vector3(1.2,0.5,0)],0x22c55e,1);
    const ray1 = line([new THREE.Vector3(-1.2,0.5,0),new THREE.Vector3(0,0.5,0),new THREE.Vector3(1.2,-0.3,0)],0xf59e0b,0.9);
    const ray2 = line([new THREE.Vector3(-1.2,0.5,0),new THREE.Vector3(0,0.5,0),new THREE.Vector3(1.2,0.5,0)],0x0ea5e9,0.65);
    update = (_time,next) => {
      const f = Math.max(0.01, Number(next.focalLength));
      const doValue = Math.max(0.01, Number(next.objectDistance));
      const denominator = 1/f - 1/doValue;
      const di = Math.abs(denominator)<1e-5 ? Math.sign(denominator || 1) * 10000 : 1/denominator;
      const mappedImageX = THREE.MathUtils.clamp(di/20,-3.3,3.3);
      const objectX = -THREE.MathUtils.clamp(doValue/25,0.65,3.0);
      const magnification = -di/doValue;
      const objectHeight = THREE.MathUtils.clamp(Number(next.objectHeight)*0.15,0.12,1.2);
      const imageHeight = THREE.MathUtils.clamp(magnification*objectHeight,-2.2,2.2);
      const objectTop = new THREE.Vector3(objectX,0.5+objectHeight,0);
      const imageTop = new THREE.Vector3(mappedImageX,0.5+imageHeight,0);
      objectPole.geometry.dispose();
      objectPole.geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(objectX,-0.3,0),objectTop]);
      objectTip.position.copy(objectTop);
      imageLine.geometry.dispose();
      imageLine.geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(mappedImageX,-0.3,0),imageTop]);
      ray1.geometry.dispose();
      ray1.geometry = new THREE.BufferGeometry().setFromPoints([objectTop,new THREE.Vector3(0,objectTop.y,0),imageTop]);
      ray2.geometry.dispose();
      ray2.geometry = new THREE.BufferGeometry().setFromPoints([objectTop,new THREE.Vector3(0,0.5,0),imageTop]);
    };
  } else if (experiment === "electrostatics") {
    const chargeA = sphere(0.34, 0xef4444, [-1.6, 0.25, 0]);
    const chargeB = sphere(0.34, 0x2563eb, [1.6, 0.25, 0]);
    const fieldLines = Array.from({length:12},(_,i)=>{
      const a = (i/12)*Math.PI*2;
      const z = Math.cos(a)*0.45;
      const y = Math.sin(a)*0.45;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.6,0.25,0),
        new THREE.Vector3(-1.25,y+0.25,z),
        new THREE.Vector3(0,y*2+0.25,z*1.7),
        new THREE.Vector3(1.3,y+0.25,z)
      ]);
      return tube(curve,0.012,0x7c3aed,32);
    });
    let previousSign1 = Math.sign(Number(params.charge1));
    let previousSign2 = Math.sign(Number(params.charge2));
    update = (_time,next) => {
      const sign1 = Math.sign(Number(next.charge1));
      const sign2 = Math.sign(Number(next.charge2));
      if (sign1 !== previousSign1) {
        chargeA.material = mat(sign1 >= 0 ? 0xef4444 : 0x2563eb,0.22,0.2);
        previousSign1 = sign1;
      }
      if (sign2 !== previousSign2) {
        chargeB.material = mat(sign2 >= 0 ? 0xef4444 : 0x2563eb,0.22,0.2);
        previousSign2 = sign2;
      }
      chargeB.position.x = 1.6 * THREE.MathUtils.clamp(Number(next.distance)/18,0.5,2.5);
      fieldLines.forEach((fieldLine)=>{fieldLine.visible = sign1 !== 0 || sign2 !== 0;});
    };
  } else if (experiment === "circuit") {
    mesh(new THREE.CylinderGeometry(0.28,0.28,1.0,32),mat(0x22c55e,0.3,0.3),[-2.5,0,0]);
    const resistor1 = box([0.95,0.38,0.4],0xf97316,[-0.5,0.8,0]);
    const resistor2 = box([0.95,0.38,0.4],0x8b5cf6,[0.95,0.8,0]);

    const seriesGroup = new THREE.Group();
    const parallelGroup = new THREE.Group();
    world.add(seriesGroup, parallelGroup);
    const makePath = (points: THREE.Vector3[], parent: THREE.Group) => {
      const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
      const wire = mesh(new THREE.TubeGeometry(curve, 110, 0.035, 8, false), mat(0x475569, 0.3, 0.75), [0,0,0], parent);
      return curve;
    };

    const seriesPath = makePath([
      new THREE.Vector3(-2.5,0.5,0), new THREE.Vector3(-2.5,1.35,0),
      new THREE.Vector3(-0.975,1.35,0), new THREE.Vector3(-0.975,0.8,0),
      new THREE.Vector3(-0.025,0.8,0), new THREE.Vector3(0.475,0.8,0),
      new THREE.Vector3(1.425,0.8,0), new THREE.Vector3(2.25,0.8,0),
      new THREE.Vector3(2.25,-1.2,0), new THREE.Vector3(-2.5,-1.2,0),
      new THREE.Vector3(-2.5,-0.5,0)
    ], seriesGroup);

    const parallelPath = makePath([
      new THREE.Vector3(-2.5,0.5,0), new THREE.Vector3(-2.5,1.55,0),
      new THREE.Vector3(-0.65,1.55,0), new THREE.Vector3(-0.65,0.7,0),
      new THREE.Vector3(0.025,0.7,0),
      new THREE.Vector3(-0.65,0.7,0), new THREE.Vector3(-0.65,-0.5,0),
      new THREE.Vector3(0.025,-0.5,0),
      new THREE.Vector3(0.975,-0.5,0), new THREE.Vector3(1.65,-0.5,0),
      new THREE.Vector3(1.65,0.7,0), new THREE.Vector3(0.975,0.7,0),
      new THREE.Vector3(1.65,0.7,0), new THREE.Vector3(1.65,1.55,0),
      new THREE.Vector3(2.25,1.55,0), new THREE.Vector3(2.25,-1.2,0),
      new THREE.Vector3(-2.5,-1.2,0), new THREE.Vector3(-2.5,-0.5,0)
    ], parallelGroup);

    const electrons = Array.from({length:12},(_,i)=>sphere(0.07,0x38bdf8,[0,0,0]));
    update = (time,next) => {
      const parallel = next.connection === "parallel";
      resistor1.position.set(parallel ? 0.5 : -0.5, parallel ? 0.7 : 0.8, 0);
      resistor2.position.set(parallel ? 0.5 : 0.95, parallel ? -0.5 : 0.8, 0);
      seriesGroup.visible = !parallel;
      parallelGroup.visible = parallel;

      const r1 = Math.max(0.1,Number(next.resistance1));
      const r2 = Math.max(0.1,Number(next.resistance2));
      const equivalent = parallel ? 1 / (1 / r1 + 1 / r2) : r1 + r2;
      const current = Number(next.voltage) / equivalent;
      const activePath = parallel ? parallelPath : seriesPath;
      electrons.forEach((electron,index)=>electron.position.copy(activePath.getPointAt((index/12 + time*(0.02+Math.abs(current)*0.02))%1)));
    };
  } else if (experiment === "capacitor") {
    const plateA = box([0.18,2.2,1.4],0x2563eb,[-0.65,0,0]);
    const plateB = box([0.18,2.2,1.4],0xf97316,[0.65,0,0]);
    const fieldLines = Array.from({length:9},(_,i)=>line([new THREE.Vector3(-0.55,-0.9+i*0.22,0),new THREE.Vector3(0.55,-0.9+i*0.22,0)],0x0ea5e9,0.7));
    const chargeDots = Array.from({length:30},(_,i)=>sphere(0.045,i%2?0xf97316:0x2563eb,[-0.65+(i%2)*1.3,-1+(i%10)*0.2,Math.sin(i)*0.4]));
    update = (time,next) => {
      const tau = Math.max(0.001,Number(next.resistance)*1000*Number(next.capacitance)*1e-6);
      const fraction = next.mode === "discharge" ? Math.exp(-time/tau) : 1-Math.exp(-time/tau);
      chargeDots.forEach((dot,index)=>{dot.visible = fraction > (index%10)/12;});
      fieldLines.forEach((item)=>{item.visible=fraction>0.02;});
    };
  } else if (experiment === "magnetism") {
    const magnet = box([0.5,1.0,0.5],0x2563eb,[0,0,0]);
    const pathPoints = Array.from({length:180},(_,i)=>{
      const t = i/179*Math.PI*5;
      return new THREE.Vector3(Math.cos(t)*1.1, t/Math.PI*0.28-0.7, Math.sin(t)*1.1);
    });
    const helix = new THREE.CatmullRomCurve3(pathPoints);
    tube(helix,0.025,0x8b5cf6,180);
    const particle = sphere(0.16,0xf97316,[1.1,-0.7,0]);
    const fieldRings = Array.from({length:4},(_,i)=>{
      const ring=mesh(new THREE.TorusGeometry(0.8+i*0.42,0.014,6,64),mat(0x38bdf8,0.35,0.25),[0,0,0]);
      return ring;
    });
    update = (time,next) => {
      const angle=Number(next.angle)*Math.PI/180;
      const phase=(time/12)*Math.PI*5;
      particle.position.copy(helix.getPointAt((time/12)%1));
      magnet.rotation.y=phase*0.05;
      fieldRings.forEach((ring)=>{ring.rotation.x=angle;});
    };
  } else if (experiment === "induction") {
    for(let i=0;i<18;i+=1){
      const turn=mesh(new THREE.TorusGeometry(1.0,0.035,8,48),mat(0xf59e0b,0.24,0.72),[0,0,0]);
      turn.position.x=-1.5+i*0.18;
      turn.rotation.y=Math.PI/2;
    }
    const magnet=box([1.3,0.38,0.38],0x2563eb,[-2.3,0.2,0]);
    box([0.04,0.42,0.42],0xef4444,[-2.9,0.2,0]);
    box([0.04,0.42,0.42],0xffffff,[-1.7,0.2,0]);
    const meter=mesh(new THREE.CylinderGeometry(0.62,0.62,0.16,48),mat(0xf8fafc,0.18,0.1),[2.5,0.45,0]);
    const needle=box([0.07,0.65,0.07],0xef4444,[2.5,0.78,0]);
    update = (time,next) => {
      const phase=time*Number(next.frequency)*0.5*Math.PI;
      magnet.position.x=-2.3+Math.sin(phase)*1.35;
      needle.rotation.z=Math.sin(phase)*0.8*Number(next.turns)/240;
      needle.rotation.z=THREE.MathUtils.clamp(needle.rotation.z,-1.1,1.1);
    };
  }

  const floor = mesh(new THREE.PlaneGeometry(24,24), mat(0xdbeafe,0.92,0), [0,-2.05,0]);
  floor.rotation.x = -Math.PI/2;
  const grid = new THREE.GridHelper(18,18,0x93c5fd,0xcbd5e1);
  grid.position.y = -2.04;
  world.add(grid);

  return { update };
}

export default function Physics3DScene({ experiment, params, elapsed, running }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const runtimeRef = useRef<SceneRuntime | null>(null);
  const liveRef = useRef({ params, elapsed, running });
  const [supported, setSupported] = useState<boolean | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => { liveRef.current = { params, elapsed, running }; }, [params, elapsed, running]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let frame = 0;
    let resizeObserver: ResizeObserver | null = null;
    let disposed = false;

    try {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xeaf4ff);
      scene.fog = new THREE.Fog(0xeaf4ff, 11, 24);
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
      camera.position.set(7.5, 5.8, 10.5);
      camera.fov = 48;
      camera.updateProjectionMatrix();
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
      const initialWidth = Math.max(1, host.clientWidth);
      const initialHeight = Math.max(180, host.clientHeight);
      renderer.setSize(initialWidth, initialHeight, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.shadowMap.enabled = false;
      renderer.domElement.setAttribute("aria-label", "Fare veya dokunma ile döndürülebilen etkileşimli üç boyutlu fizik deneyi");
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.touchAction = "pan-y";
      host.appendChild(renderer.domElement);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x64748b, 2.0));
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
      keyLight.position.set(6, 9, 7);
      scene.add(keyLight);
      const rimLight = new THREE.PointLight(0x7dd3fc, 1.0, 22);
      rimLight.position.set(-5, 4, -4);
      scene.add(rimLight);
      controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(0, 0.2, 0);
      controls.enableDamping = true;
      controls.dampingFactor = 0.075;
      controls.enablePan = false;
      controls.minDistance = 5;
      controls.maxDistance = 17;
      controls.minPolarAngle = 0.22;
      controls.maxPolarAngle = Math.PI * 0.48;
      runtimeRef.current = createPhysicsScene(scene, experiment, liveRef.current.params);
      setSupported(true);
      setError(false);

      const resize = () => {
        if (!renderer || !host || disposed) return;
        const width = Math.max(1, host.clientWidth);
        const height = Math.max(180, host.clientHeight);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      resize();

      const animate = () => {
        if (disposed || !renderer || !controls) return;
        frame = requestAnimationFrame(animate);
        const live = liveRef.current;
        runtimeRef.current?.update(live.elapsed, live.params);
        controls.update();
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        disposed = true;
        cancelAnimationFrame(frame);
        resizeObserver?.disconnect();
        controls?.dispose();
        runtimeRef.current = null;
        scene.traverse((object) => {
          const meshObject = object as THREE.Mesh;
          meshObject.geometry?.dispose?.();
          if (Array.isArray(meshObject.material)) meshObject.material.forEach((item) => item.dispose());
          else if (meshObject.material) meshObject.material.dispose();
        });
        renderer?.dispose();
        if (renderer?.domElement.parentElement === host) host.removeChild(renderer.domElement);
      };
    } catch {
      setSupported(false);
      setError(true);
      renderer?.dispose();
      return () => { disposed = true; };
    }
  }, [experiment]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-indigo-100 shadow-inner dark:border-sky-400/20 dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950">
      <div className="absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full border border-white/80 bg-white/85 px-3 py-1.5 text-[10px] font-black tracking-wide text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900/85 dark:text-slate-200">
        <span className="h-2 w-2 rounded-full bg-emerald-500" /> 3B ETKİLEŞİMLİ SAHNE
      </div>
      <div className="absolute right-3 top-3 z-10 rounded-full bg-slate-900/75 px-3 py-1.5 text-[10px] font-bold text-white">Sürükle · Döndür · Yakınlaştır</div>
      <div ref={hostRef} className="h-[210px] w-full sm:h-[280px] lg:h-[330px]" />
      {supported === false && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100/95 p-6 text-center text-xs font-semibold text-slate-600 dark:bg-slate-900/95 dark:text-slate-300">
          {error ? "Bu cihazın tarayıcısında WebGL açılamadı. Deneyin sayısal modeli ve grafikleri çalışmaya devam eder; 3B sahne için donanım hızlandırmasını açabilirsin." : "3B sahne hazırlanıyor…"}
        </div>
      )}
      <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-white/80 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-900/80 dark:text-slate-300">
        Anlık zaman: {elapsed.toFixed(1)} s {running ? "· Çalışıyor" : "· Duraklatıldı"}
      </div>
    </div>
  );
}
