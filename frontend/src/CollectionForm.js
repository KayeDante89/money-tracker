import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import { formatLocalDate, parseLocalDate } from './dateUtils';

export default function CollectionForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [collectionType, setCollectionType] = useState('budget');
  const [period, setPeriod] = useState('monthly');
  const [startDate, setStartDate] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const res = await fetch('http://localhost:3000/api/collections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        collection: {
          title,
          amount: parseFloat(amount),
          collection_type: collectionType,
          period,
          start_date: startDate
        }
      })
    });
    if (res.ok) {
      setTitle(''); setAmount(''); setCollectionType('budget'); setPeriod('monthly'); setStartDate('');
      onCreated && onCreated();
    } else {
      const data = await res.json();
      setError(data.errors ? data.errors.join(', ') : 'Error creating collection');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2} sx={{ minWidth: 260 }}>
        <h2 style={{margin: 0}}>Create Collection</h2>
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
          label="Amount"
          type="number"
          value={amount}
          onChange={e=>setAmount(e.target.value)}
          required
          variant="outlined"
          size="small"
        />
        <TextField
          select
          label="Type"
          value={collectionType}
          onChange={e=>setCollectionType(e.target.value)}
          required
          variant="outlined"
          size="small"
        >
          <MenuItem value="budget">Budget</MenuItem>
          <MenuItem value="savings_target">Savings Target</MenuItem>
        </TextField>
        <TextField
          select
          label="Period"
          value={period}
          onChange={e=>setPeriod(e.target.value)}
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
        <Button type="submit" variant="contained" color="primary">Add</Button>
      </Stack>
    </form>
  );
}
