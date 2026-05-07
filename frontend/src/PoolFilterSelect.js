import React, { useEffect, useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';

export default function PoolFilterSelect({ value, onChange }) {
  const [pools, setPools] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/pools')
      .then(res => res.json())
      .then(data => setPools(data));
  }, []);

  return (
    <FormControl size="small" sx={{ minWidth: 160 }}>
      <Select
        value={value}
        onChange={e => onChange(e.target.value)}
        displayEmpty
        sx={{ py: 1, textAlign: 'left', alignItems: 'center' }}
        renderValue={selected =>
          selected
            ? pools.find(p => p.id === selected)?.title || 'Pool'
            : <span style={{ color: '#6c6c6c', width: '100%', padding: '20px 0' }}>Pool</span>
        }
      >
        <MenuItem value="" sx={{ textAlign: 'center' }}>Pool</MenuItem>
        {pools.map(pool => (
          <MenuItem key={pool.id} value={pool.id}>{pool.title}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
