import { useEffect, useRef, useState, useMemo } from 'react';
import { Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import * as THREE from 'three';
import { initScene } from './engine/scene';
import { createGlobe } from './components/Globe';
import { createAircraft } from './components/Aircraft';
import { updatePhysics } from './engine/physics';
import { AircraftState, ControlInputs, RadioState } from './types';
import Dashboard from './components/Dashboard';
import Controls from './components/Controls';
import Radio from './components/Radio';

const initialAircraftState: AircraftState = {
  position: { x: 0, y: 0, z: 0 },
  rotation: { x: 0, y: 0, z: 0 },
  velocity: { x: 0, y: 0, z: 0 },
  angularVelocity: { x: 0, y: 0, z: 0 },
  airspeed: 0,
  altitude: 0,
  heading: 0,
  verticalSpeed: 0,
  engineRPM: 0,
  fuelLevel: 1,
};

const initialInputs: ControlInputs = {
  throttle: 0,
  aileron: 0,
  elevator: 0,
  rudder: 0,
  flaps: 0,
  brake: 0,
};

const initialRadio: RadioState = {
  com1: 122.8,
  nav1: 110.3,
};

const App = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [aircraftState, setAircraftState] = useState<AircraftState>(initialAircraftState);
  const [inputs, setInputs] = useState<ControlInputs>(initialInputs);
  const [radio, setRadio] = useState<RadioState>(initialRadio);

  const theme = useMemo(() => createTheme({
    palette: { mode: 'dark' },
  }), []);

  const refs = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    aircraft: THREE.Group;
    prop: THREE.Mesh;
    state: AircraftState;
    inputs: ControlInputs;
  } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const { scene, camera, renderer } = initScene({ container: containerRef.current });
    createGlobe({ scene });
    const { group: aircraft, prop } = createAircraft({ scene });

    refs.current = {
      scene,
      camera,
      renderer,
      aircraft,
      prop,
      state: { ...initialAircraftState },
      inputs: { ...initialInputs },
    };

    let lastTime = performance.now();
    let animationFrameId: number;

    const animate = () => {
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (refs.current) {
        const { state, inputs: currentInputs, aircraft: aircraftGroup, prop: propeller, camera: cam, renderer: rend, scene: scn } = refs.current;

        // Update physics
        const nextState = updatePhysics({ state, inputs: currentInputs, delta });
        refs.current.state = nextState;
        setAircraftState({ ...nextState });

        // Update 3D Model
        aircraftGroup.position.set(nextState.position.x, nextState.position.y, nextState.position.z);
        aircraftGroup.rotation.set(nextState.rotation.x, nextState.rotation.y, nextState.rotation.z, 'YXZ');

        // Propeller spin
        propeller.rotation.x += (nextState.airspeed * 10 + currentInputs.throttle * 50) * delta;

        // Camera follow
        const offset = new THREE.Vector3(0, 2, -10);
        offset.applyEuler(new THREE.Euler(nextState.rotation.x, nextState.rotation.y, nextState.rotation.z, 'YXZ'));
        cam.position.copy(aircraftGroup.position).add(offset);
        cam.lookAt(aircraftGroup.position);

        rend.render(scn, cam);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      if (refs.current) {
        const { camera: cam, renderer: rend } = refs.current;
        cam.aspect = window.innerWidth / window.innerHeight;
        cam.updateProjectionMatrix();
        rend.setSize(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
    };
  }, []);

  // Sync inputs from UI to ref
  useEffect(() => {
    if (refs.current) {
      refs.current.inputs = inputs;
    }
  }, [inputs]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative' }}>
        <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
        <Dashboard state={aircraftState} />
        <Controls inputs={inputs} setInputs={setInputs} />
        <Radio radio={radio} setRadio={setRadio} />
      </Box>
    </ThemeProvider>
  );
};

export default App;
