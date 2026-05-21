import React from 'react';
import { Paper, Typography, Grid, Box } from '@mui/material';
import { AircraftState } from '../types';

export interface DashboardPayload {
  state: AircraftState;
}

const Dashboard: React.FC<DashboardPayload> = ({ state }) => {
  return (
    <Paper sx={{
      position: 'absolute',
      bottom: 20,
      left: '50%',
      transform: 'translateX(-50%)',
      padding: 2,
      backgroundColor: 'rgba(0,0,0,0.7)',
      color: 'white',
      minWidth: 600
    }}>
      <Grid container spacing={2} justifyContent="space-around">
        <Grid item>
          <Box textAlign="center">
            <Typography variant="caption">AIRSPEED</Typography>
            <Typography variant="h5">{Math.round(state.airspeed * 1.94384)} KT</Typography>
          </Box>
        </Grid>
        <Grid item>
          <Box textAlign="center">
            <Typography variant="caption">ALTITUDE</Typography>
            <Typography variant="h5">{Math.round(state.altitude)} FT</Typography>
          </Box>
        </Grid>
        <Grid item>
          <Box textAlign="center">
            <Typography variant="caption">HEADING</Typography>
            <Typography variant="h5">{Math.round(state.heading)}°</Typography>
          </Box>
        </Grid>
        <Grid item>
          <Box textAlign="center">
            <Typography variant="caption">VSI</Typography>
            <Typography variant="h5">{Math.round(state.verticalSpeed)} FPM</Typography>
          </Box>
        </Grid>
        <Grid item>
          <Box textAlign="center">
            <Typography variant="caption">PITCH</Typography>
            <Typography variant="h5">{Math.round(state.rotation.x * 180 / Math.PI)}°</Typography>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default Dashboard;
