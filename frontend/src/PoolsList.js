import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PoolCard from './PoolCard';
import { Stack, Typography } from '@mui/material';
import ModalForm from './ModalForm';
import PoolForm from './PoolForm';

export default function PoolsList({ refreshKey, filterPeriod = '' }) {
  const navigate = useNavigate();
  const [pools, setPools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPool, setEditingPool] = useState(null);

  const fetchPools = () => {
    setLoading(true);
    fetch('http://localhost:3000/api/pools')
      .then(res => res.json())
      .then(data => {
        setPools(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPools();
  }, [refreshKey]);

  const handleDelete = async (pool) => {
    if (window.confirm('Delete this pool?')) {
      const res = await fetch(`http://localhost:3000/api/pools/${pool.id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchPools();
      } else {
        window.alert('Error deleting pool.');
      }
    }
  };

  if (loading) return <Typography>Loading pools...</Typography>;

  const filteredPools = pools.filter(pool => {
    const matchesPeriod = !filterPeriod || pool.period === filterPeriod;
    return matchesPeriod;
  });

  return (
    <>
      <ModalForm open={!!editingPool} onClose={() => setEditingPool(null)} title="Edit Pool">
        {editingPool && (
          <PoolForm
            onCreated={() => { setEditingPool(null); fetchPools(); }}
            initialPool={editingPool}
          />
        )}
      </ModalForm>
      {filteredPools.length === 0 ? (
        <Typography>No pools found.</Typography>
      ) : (
        <Stack spacing={2} sx={{ mt: 2 }}>
          {filteredPools.map(pool => (
            <PoolCard
              key={pool.id}
              pool={pool}
              onEdit={setEditingPool}
              onDelete={handleDelete}
              onClick={e => {
                // Prevent navigation if clicking edit/delete
                if (e && e.target.closest('.pool-action-btn')) return;
                navigate(`/pools/${pool.id}`);
              }}
            />
          ))}
        </Stack>
      )}
    </>
  );
}
