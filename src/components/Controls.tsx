import React from 'react';
import { Paper, Slider, Typography, Box, Stack } from '@mui/material';
import { ControlInputs } from '../types';

export interface ControlsPayload {
  inputs: ControlInputs;
  setInputs: (inputs: ControlInputs) => void;
}

const Controls: React.FC<ControlsPayload> = ({ inputs, setInputs }) => {
  const handleChange = (field: keyof ControlInputs) => (_: any, value: number | number[]) => {
    setInputs({ ...inputs, [field]: value as number });
  };

  return (
    <Paper sx={{
      position: 'absolute',
      top: 20,
      right: 20,
      padding: 2,
      backgroundColor: 'rgba(0,0,0,0.7)',
      color: 'white',
      width: 200
    }}>
      <Typography variant="h6" gutterBottom>Controls</Typography>
      <Stack spacing={2}>
        <Box>
          <Typography variant="caption">Throttle</Typography>
          <Slider value={inputs.throttle} min={0} max={1} step={0.01} onChange={handleChange('throttle')} size="small" />
        </Box>
        <Box>
          <Typography variant="caption">Elevator (Pitch)</Typography>
          <Slider value={inputs.elevator} min={-1} max={1} step={0.01} onChange={handleChange('elevator')} size="small" />
        </Box>
        <Box>
          <Typography variant="caption">Aileron (Roll)</Typography>
          <Slider value={inputs.aileron} min={-1} max={1} step={0.01} onChange={handleChange('aileron')} size="small" />
        </Box>
        <Box>
          <Typography variant="caption">Rudder (Yaw)</Typography>
          <Slider value={inputs.rudder} min={-1} max={1} step={0.01} onChange={handleChange('rudder')} size="small" />
        </Box>
        <Box>
          <Typography variant="caption">Flaps</Typography>
          <Slider value={inputs.flaps} min={0} max={1} step={0.25} onChange={handleChange('flaps')} size="small" />
        </Box>
        <Box>
          <Typography variant="caption">Brakes</Typography>
          <Slider value={inputs.brake} min={0} max={1} step={0.01} onChange={handleChange('brake')} size="small" />
        </Box>
      </Stack>
    </Paper>
  );
};

export default Controls;
