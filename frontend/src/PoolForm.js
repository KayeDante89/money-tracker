import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import { formatLocalDate, parseLocalDate } from './dateUtils';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';


export default function PoolForm({ onCreated, initialPool }) {
  const [title, setTitle] = useState(initialPool ? initialPool.title : '');
  const [period, setPeriod] = useState(initialPool ? initialPool.period : '');
  const [startDate, setStartDate] = useState(initialPool ? initialPool.start_date : '');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const method = initialPool ? 'PATCH' : 'POST';
    const url = initialPool ? `http://localhost:3000/api/pools/${initialPool.id}` : 'http://localhost:3000/api/pools';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pool: {
          title,
          period,
          start_date: startDate
        }
      })
    });
    if (res.ok) {
      setTitle(''); setPeriod(''); setStartDate('');
      onCreated && onCreated();
    } else {
      const data = await res.json();
      setError(data.errors ? data.errors.join(', ') : 'Error creating pool');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2} sx={{ minWidth: 260 }}>
        {error && <div style={{color:'red'}}>{error}</div>}
        <TextField
          label="Title"
          value={title}
          onChange={e=>setTitle(e.target.value)}
          required
          variant="outlined"
          size="small"
        />
        <TextField
          select
          label="Period"
          value={period}
          onChange={e=>setPeriod(e.target.value)}
          required
          variant="outlined"
          size="small"
        >
          <MenuItem value="daily">Daily</MenuItem>
          <MenuItem value="weekly">Weekly</MenuItem>
          <MenuItem value="fortnightly">Fortnightly</MenuItem>
          <MenuItem value="monthly">Monthly</MenuItem>
        </TextField>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label="Start Date"
            value={parseLocalDate(startDate)}
            onChange={date => setStartDate(formatLocalDate(date))}
            renderInput={(params) => (
              <TextField {...params} required variant="outlined" size="small" fullWidth />
            )}
            format="dd/MM/yyyy"
            disableMaskedInput
            closeOnSelect
          />
        </LocalizationProvider>
        <Button type="submit" variant="contained" color="primary">Add Pool</Button>
      </Stack>
    </form>
  );
}
