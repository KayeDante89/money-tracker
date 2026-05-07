import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import CollectionOrPoolSelect from './CollectionOrPoolSelect';
import { formatLocalDate, parseLocalDate } from './dateUtils';

export default function EditSpendingForm({ spending, people, onUpdated, onCancel }) {
  const [title, setTitle] = useState(spending.title);
  const [amount, setAmount] = useState(spending.amount);
  const initialTargetId = spending.pool_id || spending.pool?.id
    ? `pool-${spending.pool_id || spending.pool?.id}`
    : `collection-${spending.collection_id || spending.collection?.id || ''}`;
  const [targetId, setTargetId] = useState(initialTargetId);
  const [personId, setPersonId] = useState(spending.person_id || spending.person?.id || '');
  const [note, setNote] = useState(spending.note);
  const [date, setDate] = useState(spending.date);
  const [error, setError] = useState(null);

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
    const res = await fetch(`http://localhost:3000/api/spendings/${spending.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ spending: payload })
    });
    if (res.ok) {
      onUpdated && onUpdated();
    } else {
      const data = await res.json();
      setError(data.errors ? data.errors.join(', ') : 'Error updating spending');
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
        <Stack direction="row" spacing={1}>
          <Button type="submit" variant="contained" color="primary">Save</Button>
          <Button type="button" variant="outlined" color="secondary" onClick={onCancel}>Cancel</Button>
        </Stack>
      </Stack>
    </form>
  );
}
