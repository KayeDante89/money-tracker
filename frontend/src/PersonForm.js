import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function PersonForm({ onCreated }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#2196f3');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const res = await fetch('http://localhost:3000/api/people', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        person: {
          name,
          color
        }
      })
    });
    if (res.ok) {
      setName(''); setColor('#2196f3');
      onCreated && onCreated();
    } else {
      const data = await res.json();
      setError(data.errors ? data.errors.join(', ') : 'Error creating person');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2} sx={{ minWidth: 260 }}>
        {error && <div style={{color:'red'}}>{error}</div>}
        <TextField
          label="Name"
          value={name}
          onChange={e=>setName(e.target.value)}
          required
          variant="outlined"
          size="small"
        />
        <TextField
          label="Color"
          type="color"
          value={color}
          onChange={e=>setColor(e.target.value)}
          variant="outlined"
          size="small"
          InputLabelProps={{ shrink: true }}
        />
        <Button type="submit" variant="contained" color="primary">Add</Button>
      </Stack>
    </form>
  );
}
