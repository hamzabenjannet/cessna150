export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export interface AircraftState {
  position: Vector3D;
  rotation: Vector3D; // Pitch, Yaw, Roll in radians
  velocity: Vector3D;
  angularVelocity: Vector3D;
  airspeed: number;
  altitude: number;
  heading: number;
  verticalSpeed: number;
  engineRPM: number;
  fuelLevel: number; // 0 to 1
}

export interface ControlInputs {
  throttle: number; // 0 to 1
  aileron: number; // -1 to 1
  elevator: number; // -1 to 1
  rudder: number; // -1 to 1
  flaps: number; // 0, 10, 20, 40 degrees or 0 to 1
  brake: number; // 0 to 1
}

export interface RadioState {
  com1: number;
  nav1: number;
}

export interface SimulationState {
  aircraft: AircraftState;
  inputs: ControlInputs;
  radio: RadioState;
  time: number;
}

export const CESSNA_150_SPECS = {
  mass: 725, // kg (Max Takeoff Weight)
  wingArea: 14.8, // m^2
  wingspan: 10.2, // m
  maxThrust: 2000, // Newtons (approx for 100HP at low speed)
  dragCoefficient: 0.03, // simplified
  liftCoefficientSlope: 5.0, // rad^-1
};

export interface Payload<T> {
  data: T;
}
