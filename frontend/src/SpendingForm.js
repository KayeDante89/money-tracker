import React, { useState, useEffect } from 'react';
import TextField from '@mui/material/TextField';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';

import CollectionOrPoolSelect from './CollectionOrPoolSelect';
import { formatLocalDate, parseLocalDate } from './dateUtils';

export default function SpendingForm({ collections, people, onCreated }) {
  // ...existing code...

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [targetId, setTargetId] = useState(''); // format: 'collection-1' or 'pool-2'
  const [personId, setPersonId] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (collections.length > 0) setTargetId(`collection-${collections[0].id}`);
    if (people.length > 0) setPersonId(people[0].id);
  }, [collections, people]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const payload = {
      title,
      amount: parseFloat(amount),
      person_id: personId,
      note,
      date
    };
    if (targetId.startsWith('pool-')) {
      payload.pool_id = targetId.replace('pool-', '');
      payload.collection_id = null;
    } else if (targetId.startsWith('collection-')) {
      payload.collection_id = targetId.replace('collection-', '');
      payload.pool_id = null;
    }
    const res = await fetch('http://localhost:3000/api/spendings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ spending: payload })
    });
    if (res.ok) {
      setTitle(''); setAmount(''); setNote(''); setDate(''); setTargetId('');
      onCreated && onCreated();
    } else {
      const data = await res.json();
      setError(data.errors ? data.errors.join(', ') : 'Error creating spending');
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
        <CollectionOrPoolSelect value={targetId} onChange={setTargetId} />
        <TextField
          select
          label="Person"
          value={personId}
          onChange={e=>setPersonId(e.target.value)}
          required
          variant="outlined"
          size="small"
        >
          {people.map(p => <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
        </TextField>
        <TextField
          label="Note"
          value={note}
          onChange={e=>setNote(e.target.value)}
          variant="outlined"
          size="small"
        />
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label="Date"
            value={parseLocalDate(date)}
            onChange={date => setDate(formatLocalDate(date))}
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
