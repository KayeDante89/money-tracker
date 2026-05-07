import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProgressBar from './ProgressBar';
import ModalForm from './ModalForm';
import EditCollectionForm from './EditCollectionForm';
import {
  Box,
  Typography,
  Stack,
  IconButton,
  Button,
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
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import TopNav from './TopNav';
import PoolForm from './PoolForm';
import SpendingForm from './SpendingForm';
import EditSpendingForm from './EditSpendingForm';
import PersonForm from './PersonForm';
import { formatDisplayDate } from './dateUtils';

export default function CollectionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [collection, setCollection] = useState(null);
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [showPoolForm, setShowPoolForm] = useState(false);
  const [showSpendingForm, setShowSpendingForm] = useState(false);
  const [showPersonForm, setShowPersonForm] = useState(false);
  const [editingSpending, setEditingSpending] = useState(null);

  const fetchCollection = useCallback(() => {
    fetch(`http://localhost:3000/api/collections/${id}`)
      .then(res => res.json())
      .then(data => {
        setCollection(data);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    fetchCollection();
    fetch('http://localhost:3000/api/people')
      .then(res => res.json())
      .then(data => setPeople(data));
  }, [fetchCollection]);

  if (loading) return <Typography>Loading...</Typography>;
  if (!collection) return <Typography>Collection not found.</Typography>;

  const sortedSpendings = [...(collection.spendings || [])].sort((a, b) => b.date.localeCompare(a.date));
  const isSavingsTarget = collection.collection_type === 'savings_target';
  const labels = isSavingsTarget
    ? {
        amount: 'Target',
        primaryAmount: 'Amount Saved',
        entries: 'Contributions',
        addEntry: 'Add Contribution'
      }
    : {
        amount: 'Budget',
        primaryAmount: 'Amount Left',
        entries: 'Spendings',
        addEntry: 'Add Spending'
      };
  const primaryAmount = isSavingsTarget
    ? Number(collection.amount || 0) - Number(collection.amount_left || 0)
    : collection.amount_left;

  return (
    <>
      <TopNav 
        onCreatePool={() => setShowPoolForm(true)}
        onCreateSpending={() => setShowSpendingForm(true)}
        onAddPerson={() => setShowPersonForm(true)}
      />
      <Box sx={{ width: 'calc(100% - 220px)', ml: '220px', px: 2, py: 4 }}>
        <Box sx={{ maxWidth: 700, mx: 'auto' }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ width: '100%', mb: 2 }}>
            <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}>Back</Button>
            <Stack direction="row" spacing={1} sx={{ ml: 'auto' }}>
              <IconButton sx={{ color: '#000' }} onClick={() => setShowEdit(true)}><EditIcon /></IconButton>
              <IconButton sx={{ color: '#000' }} onClick={async () => {
                if(window.confirm('Delete this collection?')){
                  await fetch(`http://localhost:3000/api/collections/${id}`, {method:'DELETE'});
                  navigate('/');
                }
              }}><DeleteIcon /></IconButton>
            </Stack>
          </Stack>
          <Box>
            <Typography variant="h5" gutterBottom>{collection.title}</Typography>
            <Typography color="text.secondary">{labels.amount}: ${collection.amount}</Typography>
            <Typography color="text.secondary">{labels.primaryAmount}: ${primaryAmount}</Typography>
            <Typography color="text.secondary">Days Left: {collection.days_left}</Typography>
            <ProgressBar amountLeft={collection.amount_left} progress={collection.progress} type="linear" />
            <Box sx={{ mt: 3 }}>
              <Typography variant="h6" sx={{ mb: 1 }}>{labels.entries}</Typography>
              {sortedSpendings.length > 0 ? (
                <TableContainer component={Box}>
                  <Table size="small" aria-label="collection spendings">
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
                      {sortedSpendings.map(sp => (
                        <TableRow key={sp.id}>
                          <TableCell>{formatDisplayDate(sp.date)}</TableCell>
                          <TableCell>
                            <Typography fontWeight="bold">{sp.title}</Typography>
                            {sp.note && (
                              <Typography variant="body2" color="text.secondary">{sp.note}</Typography>
                            )}
                          </TableCell>
                          <TableCell align="right">${sp.amount}</TableCell>
                          <TableCell>{collection.title}</TableCell>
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
                                fetchCollection();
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
                <Typography color="text.secondary">No {labels.entries.toLowerCase()} yet.</Typography>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
      <ModalForm open={showEdit} onClose={() => setShowEdit(false)} title="Edit Collection">
        <EditCollectionForm
          collection={collection}
          onUpdated={() => {
            setShowEdit(false);
            fetchCollection();
          }}
          onCancel={() => setShowEdit(false)}
        />
      </ModalForm>
      <ModalForm open={showPoolForm} onClose={() => setShowPoolForm(false)} title="Create Pool">
        <PoolForm onCreated={() => setShowPoolForm(false)} />
      </ModalForm>
      <ModalForm open={showSpendingForm} onClose={() => setShowSpendingForm(false)} title={labels.addEntry}>
        {showSpendingForm && (
          <SpendingForm 
            collections={[collection]}
            people={people}
            onCreated={() => {
              setShowSpendingForm(false);
              fetchCollection();
            }}
          />
        )}
      </ModalForm>
      <ModalForm open={!!editingSpending} onClose={() => setEditingSpending(null)} title="Edit Spending">
        {editingSpending && (
          <EditSpendingForm
            spending={editingSpending}
            collections={[collection]}
            people={people}
            onUpdated={() => {
              setEditingSpending(null);
              fetchCollection();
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
              fetchCollection();
              fetch('http://localhost:3000/api/people')
                .then(res => res.json())
                .then(data => setPeople(data));
            }}
          />
        )}
      </ModalForm>
    </>
  );
}
