import React from 'react';
import { Paper, Typography, Box, TextField, Stack } from '@mui/material';
import { RadioState } from '../types';

export interface RadioPayload {
  radio: RadioState;
  setRadio: (radio: RadioState) => void;
}

const Radio: React.FC<RadioPayload> = ({ radio, setRadio }) => {
  const handleChange = (field: keyof RadioState) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setRadio({ ...radio, [field]: parseFloat(event.target.value) });
  };

  return (
    <Paper sx={{
      position: 'absolute',
      top: 20,
      left: 20,
      padding: 2,
      backgroundColor: 'rgba(0,0,0,0.7)',
      color: 'white',
      width: 180
    }}>
      <Typography variant="h6" gutterBottom>Radio Stack</Typography>
      <Stack spacing={2}>
        <Box>
          <Typography variant="caption">COM 1</Typography>
          <TextField
            variant="standard"
            type="number"
            value={radio.com1}
            onChange={handleChange('com1')}
            inputProps={{ step: 0.025, style: { color: '#00ff00', fontFamily: 'monospace' } }}
          />
        </Box>
        <Box>
          <Typography variant="caption">NAV 1</Typography>
          <TextField
            variant="standard"
            type="number"
            value={radio.nav1}
            onChange={handleChange('nav1')}
            inputProps={{ step: 0.05, style: { color: '#00ff00', fontFamily: 'monospace' } }}
          />
        </Box>
      </Stack>
    </Paper>
  );
};

export default Radio;
