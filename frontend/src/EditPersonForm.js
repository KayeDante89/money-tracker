import React, { useState } from 'react';

export default function EditPersonForm({ person, onUpdated, onCancel }) {
  const [name, setName] = useState(person.name);
  const [color, setColor] = useState(person.color);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    const res = await fetch(`http://localhost:3000/api/people/${person.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        person: {
          name,
          color
        }
      })
    });
    if (res.ok) {
      onUpdated && onUpdated();
    } else {
      const data = await res.json();
      setError(data.errors ? data.errors.join(', ') : 'Error updating person');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{marginBottom: 20}}>
      {error && <div style={{color:'red'}}>{error}</div>}
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
      <input type="color" value={color} onChange={e=>setColor(e.target.value)} />
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
