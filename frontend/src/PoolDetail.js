import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import { ArrowBack as ArrowBackIcon, Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';
import TopNav from './TopNav';
import ModalForm from './ModalForm';
import CollectionForm from './CollectionForm';
import PoolForm from './PoolForm';
import SpendingForm from './SpendingForm';
import EditSpendingForm from './EditSpendingForm';
import PersonForm from './PersonForm';
import { formatDisplayDate } from './dateUtils';

export default function PoolDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pool, setPool] = useState(null);
  const [spendings, setSpendings] = useState([]);
  const [collections, setCollections] = useState([]);
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCollectionForm, setShowCollectionForm] = useState(false);
  const [showPoolForm, setShowPoolForm] = useState(false);
  const [showSpendingForm, setShowSpendingForm] = useState(false);
  const [showPersonForm, setShowPersonForm] = useState(false);
  const [editingSpending, setEditingSpending] = useState(null);

  const fetchPool = useCallback(() => {
    setLoading(true);
    fetch(`http://localhost:3000/api/pools/${id}`)
      .then(res => res.json())
      .then(data => {
        setPool(data);
        setSpendings(data.spendings || []);
        setLoading(false);
      });
  }, [id]);

  const fetchCollectionsAndPeople = useCallback(() => {
    fetch('http://localhost:3000/api/collections')
      .then(res => res.json())
      .then(data => setCollections(data));
    fetch('http://localhost:3000/api/people')
      .then(res => res.json())
      .then(data => setPeople(data));
  }, []);

  useEffect(() => {
    fetchPool();
    fetchCollectionsAndPeople();
  }, [fetchPool, fetchCollectionsAndPeople]);

  if (loading) return <Typography>Loading pool...</Typography>;
  if (!pool) return <Typography>Pool not found.</Typography>;

  const sortedSpendings = [...spendings].sort((a, b) => b.date.localeCompare(a.date));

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
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
            Back
          </Button>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>{pool.title}</Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>Period: {pool.period}</Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>Total Spent: ${pool.total_spent}</Typography>
          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>Spendings</Typography>
          {sortedSpendings.length === 0 ? (
            <Typography>No spendings found for this pool.</Typography>
          ) : (
            <TableContainer component={Box}>
            <Table size="small" aria-label="pool spendings">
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
                {sortedSpendings.map(spending => (
                  <TableRow key={spending.id}>
                    <TableCell>{formatDisplayDate(spending.date)}</TableCell>
                    <TableCell>
                      <Typography fontWeight="bold">{spending.title}</Typography>
                      {spending.note && (
                        <Typography variant="body2" color="text.secondary">{spending.note}</Typography>
                      )}
                    </TableCell>
                    <TableCell align="right">${spending.amount}</TableCell>
                    <TableCell>{pool.title} (Pool)</TableCell>
                    <TableCell>
                      {spending.person ? (
                        <Chip
                          label={spending.person.name}
                          size="small"
                          sx={{
                            bgcolor: spending.person.color,
                            color: '#fff',
                            fontWeight: 600
                          }}
                        />
                      ) : (
                        <Typography component="span" color="text.secondary">Unknown</Typography>
                      )}
                    </TableCell>
                    <TableCell align="center">
                      <IconButton color="primary" size="small" onClick={() => setEditingSpending(spending)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                    <TableCell align="center">
                      <IconButton color="error" size="small" onClick={async () => {
                        if(window.confirm('Delete this spending?')){
                          await fetch(`http://localhost:3000/api/spendings/${spending.id}`, {method:'DELETE'});
                          fetchPool();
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
              fetchPool();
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
              fetchPool();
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
