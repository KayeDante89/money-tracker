import React, { useEffect, useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

export default function PoolSelect({ value, onChange }) {
  const [pools, setPools] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/pools')
      .then(res => res.json())
      .then(data => setPools(data));
  }, []);

  return (
    <TextField
      select
      label="Pool (optional)"
      value={value}
      onChange={e => onChange(e.target.value)}
      variant="outlined"
      size="small"
      fullWidth
    >
      <MenuItem value="">None</MenuItem>
      {pools.map(pool => (
        <MenuItem key={pool.id} value={pool.id}>{pool.title}</MenuItem>
      ))}
    </TextField>
  );
}
