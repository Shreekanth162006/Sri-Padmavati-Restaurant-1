import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, RotateCw } from 'lucide-react';
import {
  createMeduVadaModel,
  createMeduVadaLookDevLights,
  createMeduVadaEnvironment,
  frameMeduVadaCamera,
  createMeduVadaInspectControls,
  configureMeduVadaRenderer,
} from '../generated/meduVadaModel';
import {
  createDosaModel,
  createDosaLookDevLights,
  createDosaEnvironment,
  frameDosaCamera,
  createDosaInspectControls,
  configureDosaRenderer,
} from '../generated/dosaModel';
import {
  createBiryaniModel,
  createBiryaniLookDevLights,
  createBiryaniEnvironment,
  frameBiryaniCamera,
  createBiryaniInspectControls,
  configureBiryaniRenderer,
} from '../generated/biryaniModel';
import { getGeneratedModelKey } from '../utils/generatedDishModels';

// Models generated with the img2threejs skill from the restaurant's dish photos.
const MODEL_PRESETS = {
  vada: {
    label: 'Medu Vada · procedural 3D',
    createModel: createMeduVadaModel,
    createLights: createMeduVadaLookDevLights,
    createEnvironment: createMeduVadaEnvironment,
    frameCamera: frameMeduVadaCamera,
    createControls: createMeduVadaInspectControls,
    configureRenderer: configureMeduVadaRenderer,
  },
  dosa: {
    label: 'Ghee Roast Dosa · procedural 3D',
    createModel: createDosaModel,
    createLights: createDosaLookDevLights,
    createEnvironment: createDosaEnvironment,
    frameCamera: frameDosaCamera,
    createControls: createDosaInspectControls,
    configureRenderer: configureDosaRenderer,
  },
  biryani: {
    label: 'Veg Dum Biryani · procedural 3D',
    createModel: createBiryaniModel,
    createLights: createBiryaniLookDevLights,
    createEnvironment: createBiryaniEnvironment,
    frameCamera: frameBiryaniCamera,
    createControls: createBiryaniInspectControls,
    configureRenderer: configureBiryaniRenderer,
  },
};

export default function Img2ThreeDishViewer({ dish, compact = false }) {
  const mountRef = useRef(null);
  const controlsRef = useRef(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [failed, setFailed] = useState(false);

  const modelKey = getGeneratedModelKey(dish);
  const preset = MODEL_PRESETS[modelKey];

  useEffect(() => {
    if (!preset || !mountRef.current) return undefined;
    const mount = mountRef.current;
    let renderer;
    let frameId;
    let disposed = false;

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      preset.configureRenderer(renderer);

      const scene = new THREE.Scene();
      scene.environment = preset.createEnvironment(renderer);
      scene.add(preset.createLights('reference'));

      const model = preset.createModel({ castShadow: true, receiveShadow: true, qualityPriority: 'balanced' });
      scene.add(model);
      const bounds = new THREE.Box3().setFromObject(model);
      const center = bounds.getCenter(new THREE.Vector3());

      const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 100);
      preset.frameCamera(camera, model, { margin: 1.25, azimuthDeg: 28, elevationDeg: 20 });

      const controls = preset.createControls(camera, renderer.domElement);
      controls.target.copy(center);
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 1.1;
      controls.update();
      controlsRef.current = controls;

      const resize = () => {
        const width = mount.clientWidth || 1;
        const height = mount.clientHeight || 1;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(mount);

      const render = () => {
        if (disposed) return;
        controls.update();
        renderer.render(scene, camera);
        frameId = requestAnimationFrame(render);
      };
      render();

      mount.appendChild(renderer.domElement);

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        observer.disconnect();
        controlsRef.current = null;
        controls.dispose();
        scene.traverse((object) => {
          if (object.geometry) object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.filter(Boolean).forEach((material) => material.dispose());
        });
        scene.environment?.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      };
    } catch (error) {
      // WebGL may be unavailable (older devices / privacy settings). The photo remains usable.
      setFailed(true);
      if (renderer) renderer.dispose();
      return undefined;
    }
    // autoRotate is applied through controlsRef so toggling it does not rebuild the scene.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelKey]);

  useEffect(() => {
    if (controlsRef.current) controlsRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  if (!preset) return null;

  if (failed) {
    return (
      <div className={`w-full ${compact ? 'h-64' : 'h-72 sm:h-80'} flex items-center justify-center bg-[#ffffff]`}>
        <img loading="lazy" decoding="async" src={dish?.image} alt={dish?.name} className="h-full w-full object-contain" />
      </div>
    );
  }

  return (
    <div className={`relative w-full ${compact ? 'h-64' : 'h-72 sm:h-80'} bg-[#ffffff]`}>
      <div ref={mountRef} className="w-full h-full" />

      <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-[#ffffff]/90 px-2.5 py-1 text-[10px] font-bold text-[#650709] border border-[#650709]/15">
        <Box className="w-3 h-3" />
        <span>{preset.label}</span>
      </div>

      <button
        type="button"
        onClick={() => setAutoRotate((value) => !value)}
        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#650709] text-white px-3 py-1.5 text-[10px] font-bold hover:bg-[#0f3524] transition-colors"
        aria-label={autoRotate ? 'Pause rotation' : 'Start rotation'}
      >
        <RotateCw className={`w-3 h-3 ${autoRotate ? 'animate-spin' : ''}`} />
        {autoRotate ? 'Pause spin' : 'Spin'}
      </button>

      <p className="absolute bottom-3 left-3 text-[10px] font-semibold text-[#686a63]">
        Drag to rotate · scroll to zoom · built with img2threejs
      </p>
    </div>
  );
}
