import * as THREE from 'three';

export interface GlobePayload {
  scene: THREE.Scene;
}

export const createGlobe = ({ scene }: GlobePayload) => {
  const EARTH_RADIUS = 6371000; // meters

  const geometry = new THREE.SphereGeometry(EARTH_RADIUS, 128, 128);

  // Create a canvas for the world map
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const context = canvas.getContext('2d');
  if (context) {
    context.fillStyle = '#1a3a6d'; // Ocean
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#2d5a27'; // Land
    // Draw some simple continents
    context.beginPath();
    context.ellipse(500, 400, 300, 200, 0, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.ellipse(1200, 500, 400, 250, 0, 0, Math.PI * 2);
    context.fill();
    // Grid lines
    context.strokeStyle = 'rgba(255,255,255,0.1)';
    for(let i=0; i<canvas.width; i+=100) {
      context.beginPath(); context.moveTo(i, 0); context.lineTo(i, canvas.height); context.stroke();
    }
    for(let i=0; i<canvas.height; i+=100) {
      context.beginPath(); context.moveTo(0, i); context.lineTo(canvas.width, i); context.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.MeshPhongMaterial({
    map: texture,
    wireframe: false,
  });

  const globe = new THREE.Mesh(geometry, material);
  // Center of the earth is at (0, -EARTH_RADIUS, 0) relative to the start position
  globe.position.set(0, -EARTH_RADIUS, 0);
  scene.add(globe);

  return globe;
};
