import { AircraftState, ControlInputs, CESSNA_150_SPECS, Vector3D } from '../types';

export interface PhysicsPayload {
  state: AircraftState;
  inputs: ControlInputs;
  delta: number;
}

const G = 9.81;
const RHO = 1.225; // Air density at sea level

export const updatePhysics = ({ state, inputs, delta }: PhysicsPayload): AircraftState => {
  // 1. Calculate Airspeed
  const vx = state.velocity.x;
  const vy = state.velocity.y;
  const vz = state.velocity.z;
  const airspeed = Math.sqrt(vx * vx + vy * vy + vz * vz);

  // 2. Forces in local coordinates
  // Thrust
  const thrust = inputs.throttle * CESSNA_150_SPECS.maxThrust;

  // Lift (simplified: L = 0.5 * rho * v^2 * S * Cl)
  // Cl depends on angle of attack. For now, let's use pitch as a proxy for alpha.
  const alpha = -state.rotation.x; // Simplified
  const Cl = CESSNA_150_SPECS.liftCoefficientSlope * (alpha + 0.05); // 0.05 is approx angle of zero lift
  const lift = 0.5 * RHO * airspeed * airspeed * CESSNA_150_SPECS.wingArea * Cl;

  // Drag
  const Cd = CESSNA_150_SPECS.dragCoefficient + (Cl * Cl) / (Math.PI * 7.0 * 0.8); // 7.0 is aspect ratio, 0.8 efficiency
  const drag = 0.5 * RHO * airspeed * airspeed * CESSNA_150_SPECS.wingArea * Cd;

  // 3. Acceleration (Local)
  // Forward (Z is usually forward in Three.js, but let's decide: Z is forward, Y is up, X is right)
  const azLocal = (thrust - drag) / CESSNA_150_SPECS.mass;
  const ayLocal = (lift) / CESSNA_150_SPECS.mass;

  // Propeller wash and basic speed-based control effectiveness
  const controlEffectiveness = Math.min(1.0, airspeed / 20.0 + inputs.throttle * 0.2);

  // 4. Update Angular Velocity based on inputs
  const pitchTarget = inputs.elevator * 0.8 * controlEffectiveness; // rad/s
  const rollTarget = -inputs.aileron * 1.5 * controlEffectiveness;
  const yawTarget = -inputs.rudder * 0.5 * controlEffectiveness;

  state.angularVelocity.x += (pitchTarget - state.angularVelocity.x) * delta * 2;
  state.angularVelocity.y += (yawTarget - state.angularVelocity.y) * delta * 2;
  state.angularVelocity.z += (rollTarget - state.angularVelocity.z) * delta * 2;

  // 5. Update Rotation
  state.rotation.x += state.angularVelocity.x * delta;
  state.rotation.y += state.angularVelocity.y * delta;
  state.rotation.z += state.angularVelocity.z * delta;

  // 6. Convert Local Acceleration to World Acceleration (Very simplified)
  const sinP = Math.sin(state.rotation.x);
  const cosP = Math.cos(state.rotation.x);
  const sinY = Math.sin(state.rotation.y);
  const cosY = Math.cos(state.rotation.y);
  const sinR = Math.sin(state.rotation.z);
  const cosR = Math.cos(state.rotation.z);

  // For Cessna 150, we'll simplify rotation application
  // Local Z is forward.
  const axWorld = azLocal * Math.sin(state.rotation.y) * Math.cos(state.rotation.x);
  const ayWorld = (ayLocal * Math.cos(state.rotation.x) * Math.cos(state.rotation.z)) + (azLocal * -Math.sin(state.rotation.x)) - G;
  const azWorld = azLocal * Math.cos(state.rotation.y) * Math.cos(state.rotation.x);

  // 7. Update Velocity
  state.velocity.x += axWorld * delta;
  state.velocity.y += ayWorld * delta;
  state.velocity.z += azWorld * delta;

  // 8. Update Position
  state.position.x += state.velocity.x * delta;
  state.position.y += state.velocity.y * delta;
  state.position.z += state.velocity.z * delta;

  // Ground collision
  const onGround = state.position.y <= 0;
  if (onGround) {
    state.position.y = 0;
    state.velocity.y = Math.max(0, state.velocity.y);

    // Rolling friction
    const friction = 0.05;
    const speed = Math.sqrt(state.velocity.x ** 2 + state.velocity.z ** 2);
    if (speed > 0) {
      const drop = speed * friction * delta;
      const newSpeed = Math.max(0, speed - drop);
      const ratio = newSpeed / speed;
      state.velocity.x *= ratio;
      state.velocity.z *= ratio;
    }
  }

  // 9. Update Instrument Values
  state.airspeed = airspeed;
  state.altitude = state.position.y * 3.28084; // meters to feet
  state.heading = (state.rotation.y * 180 / Math.PI) % 360;
  state.verticalSpeed = state.velocity.y * 196.85; // m/s to fpm

  return state;
};
