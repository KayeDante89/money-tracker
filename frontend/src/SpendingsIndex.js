import React, { useCallback, useEffect, useState } from 'react';
import {
  Box,
  Typography,
  IconButton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import TopNav from './TopNav';
import ModalForm from './ModalForm';
import CollectionForm from './CollectionForm';
import PoolForm from './PoolForm';
import SpendingForm from './SpendingForm';
import EditSpendingForm from './EditSpendingForm';
import PersonForm from './PersonForm';
import { formatDisplayDate } from './dateUtils';

export default function SpendingsIndex() {
  const [spendings, setSpendings] = useState([]);
  const [collections, setCollections] = useState([]);
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCollectionForm, setShowCollectionForm] = useState(false);
  const [showPoolForm, setShowPoolForm] = useState(false);
  const [showSpendingForm, setShowSpendingForm] = useState(false);
  const [showPersonForm, setShowPersonForm] = useState(false);
  const [editingSpending, setEditingSpending] = useState(null);

  const fetchSpendings = useCallback(() => {
    fetch('http://localhost:3000/api/spendings')
      .then(res => res.json())
      .then(data => {
        const sorted = [...data].sort((a, b) => b.date.localeCompare(a.date));
        setSpendings(sorted);
        setLoading(false);
      });
  }, []);

  const fetchCollectionsAndPeople = useCallback(() => {
    fetch('http://localhost:3000/api/collections')
      .then(res => res.json())
      .then(data => setCollections(data));
    fetch('http://localhost:3000/api/people')
      .then(res => res.json())
      .then(data => setPeople(data));
  }, []);

  useEffect(() => {
    fetchSpendings();
    fetchCollectionsAndPeople();
  }, [fetchSpendings, fetchCollectionsAndPeople]);

  if (loading) return <Typography>Loading...</Typography>;

  const getGroupName = (spending) => {
    if (spending.collection) return spending.collection.title;
    if (spending.pool) return `${spending.pool.title} (Pool)`;
    return 'Unknown';
  };

  return (
    <>
      <TopNav
        onCreateCollection={() => setShowCollectionForm(true)}
        onCreatePool={() => setShowPoolForm(true)}
        onCreateSpending={() => setShowSpendingForm(true)}
        onAddPerson={() => setShowPersonForm(true)}
      />
      <Box sx={{ width: 'calc(100% - 220px)', ml: '220px', px: 2, py: 4 }}>
        <Box sx={{ maxWidth: 700, mx: 'auto' }}>
          <Typography variant="h4" gutterBottom>All Spendings</Typography>
          {spendings.length > 0 ? (
            <TableContainer component={Box}>
            <Table size="small" aria-label="all spendings">
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell align="right">Amount</TableCell>
                  <TableCell>Group</TableCell>
                  <TableCell>Person</TableCell>
                  <TableCell align="center">Edit</TableCell>
                  <TableCell align="center">Delete</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {spendings.map(sp => (
                  <TableRow key={sp.id}>
                    <TableCell>{formatDisplayDate(sp.date)}</TableCell>
                    <TableCell>
                      <Typography fontWeight="bold">{sp.title}</Typography>
                      {sp.note && (
                        <Typography variant="body2" color="text.secondary">{sp.note}</Typography>
                      )}
                    </TableCell>
                    <TableCell align="right">${sp.amount}</TableCell>
                    <TableCell>{getGroupName(sp)}</TableCell>
                    <TableCell>
                      {sp.person ? (
                        <Chip
                          label={sp.person.name}
                          size="small"
                          sx={{
                            bgcolor: sp.person.color,
                            color: '#fff',
                            fontWeight: 600
                          }}
                        />
                      ) : (
                        <Typography component="span" color="text.secondary">Unknown</Typography>
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <IconButton color="primary" size="small" onClick={() => setEditingSpending(sp)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                    <TableCell align="center">
                      <IconButton color="error" size="small" onClick={async () => {
                        if(window.confirm('Delete this spending?')){
                          await fetch(`http://localhost:3000/api/spendings/${sp.id}`, {method:'DELETE'});
                          fetchSpendings();
                        }
                      }}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            </TableContainer>
          ) : (
            <Typography color="text.secondary">No spendings yet.</Typography>
          )}
        </Box>
      </Box>
      <ModalForm open={showCollectionForm} onClose={() => setShowCollectionForm(false)} title="Create Collection">
        <CollectionForm
          onCreated={() => {
            setShowCollectionForm(false);
            fetchCollectionsAndPeople();
          }}
        />
      </ModalForm>
      <ModalForm open={showPoolForm} onClose={() => setShowPoolForm(false)} title="Create Pool">
        <PoolForm onCreated={() => setShowPoolForm(false)} />
      </ModalForm>
      <ModalForm open={showSpendingForm} onClose={() => setShowSpendingForm(false)} title="Create Spending">
        {showSpendingForm && (
          <SpendingForm
            collections={collections}
            people={people}
            onCreated={() => {
              setShowSpendingForm(false);
              fetchSpendings();
              fetchCollectionsAndPeople();
            }}
          />
        )}
      </ModalForm>
      <ModalForm open={!!editingSpending} onClose={() => setEditingSpending(null)} title="Edit Spending">
        {editingSpending && (
          <EditSpendingForm
            spending={editingSpending}
            collections={collections}
            people={people}
            onUpdated={() => {
              setEditingSpending(null);
              fetchSpendings();
            }}
            onCancel={() => setEditingSpending(null)}
          />
        )}
      </ModalForm>
      <ModalForm open={showPersonForm} onClose={() => setShowPersonForm(false)} title="Add Person">
        {showPersonForm && (
          <PersonForm
            onCreated={() => {
              setShowPersonForm(false);
              fetchCollectionsAndPeople();
            }}
          />
        )}
      </ModalForm>
    </>
  );
}
