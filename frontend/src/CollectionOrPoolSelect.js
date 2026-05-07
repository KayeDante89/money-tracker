import React, { useEffect, useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

export default function CollectionOrPoolSelect({ value, onChange }) {
  const [collections, setCollections] = useState([]);
  const [pools, setPools] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/collections')
      .then(res => res.json())
      .then(data => setCollections(data));
    fetch('http://localhost:3000/api/pools')
      .then(res => res.json())
      .then(data => setPools(data));
  }, []);

  return (
    <TextField
      select
      label="Collection or Pool"
      value={value}
      onChange={e => onChange(e.target.value)}
      required
      variant="outlined"
      size="small"
      fullWidth
    >
      {collections.map(col => (
        <MenuItem key={`col-${col.id}`} value={`collection-${col.id}`}>{col.title}</MenuItem>
      ))}
      {pools.map(pool => (
        <MenuItem key={`pool-${pool.id}`} value={`pool-${pool.id}`}>{pool.title} (Pool)</MenuItem>
      ))}
    </TextField>
  );
}
