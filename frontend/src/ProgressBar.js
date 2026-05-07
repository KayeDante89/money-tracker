import React from 'react';
import { Box, CircularProgress, LinearProgress, Typography } from '@mui/material';

export default function ProgressBar({ amountLeft, progress, label, type = 'linear' }) {
  const value = Math.max(0, Math.min(100, Number(progress) || 0));
  const displayLabel = label ? label : `$${amountLeft} left`;

  if (type === 'circular') {
    return (
      <Box sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 92, height: 92, flexShrink: 0 }}>
        <CircularProgress
          variant="determinate"
          value={value}
          size={92}
          thickness={4}
          sx={{ color: '#8460d1' }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            px: 1,
            textAlign: 'center'
          }}
        >
          <Typography variant="caption" sx={{ fontWeight: 700, lineHeight: 1.15 }}>
            {displayLabel}
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', mt: 2 }}>
      <Box sx={{ position: 'relative' }}>
        <LinearProgress
          variant="determinate"
          value={value}
          sx={{
            height: 24,
            borderRadius: 2,
            bgcolor: '#eee',
            boxShadow: 'inset 0 1px 3px #ccc',
            '& .MuiLinearProgress-bar': {
              bgcolor: '#8460d1',
              borderRadius: 2
            }
          }}
        />
        <Typography
          sx={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#ffffff',
            fontWeight: 'bold',
            zIndex: 1
          }}
        >
          {displayLabel}
        </Typography>
      </Box>
    </Box>
  );
}
