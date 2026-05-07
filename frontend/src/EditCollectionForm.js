import React, { useState } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import { formatLocalDate, parseLocalDate } from './dateUtils';

export default function EditCollectionForm({ collection, onUpdated, onCancel }) {
  const [title, setTitle] = useState(collection.title);
  const [amount, setAmount] = useState(collection.amount);
  const [collectionType, setCollectionType] = useState(collection.collection_type || 'budget');
  const [period, setPeriod] = useState(collection.period);
  const [startDate, setStartDate] = useState(collection.start_date);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const res = await fetch(`http://localhost:3000/api/collections/${collection.id}`, {
      method: 'PUT',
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
      onUpdated && onUpdated();
    } else {
      const data = await res.json();
      setError(data.errors ? data.errors.join(', ') : 'Error updating collection');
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
        <Stack direction="row" spacing={1}>
          <Button type="submit" variant="contained" color="primary">Save</Button>
          <Button type="button" variant="outlined" color="secondary" onClick={onCancel}>Cancel</Button>
        </Stack>
      </Stack>
    </form>
  );
}
