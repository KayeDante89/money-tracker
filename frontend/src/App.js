import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Typography,
  Box,
  Card,
  CardContent,
  Stack,
  IconButton,
  Menu,
  MenuItem,
  Select,
  FormControl
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ModalForm from './ModalForm';
import CollectionForm from './CollectionForm';
import PoolForm from './PoolForm';
import SpendingForm from './SpendingForm';
import PersonForm from './PersonForm';
import EditCollectionForm from './EditCollectionForm';
import EditSpendingForm from './EditSpendingForm';
import TopNav from './TopNav';
import PoolsList from './PoolsList';

function App() {
  const navigate = useNavigate();
  const [collections, setCollections] = useState([]);
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCollectionForm, setShowCollectionForm] = useState(false);
  const [showPoolForm, setShowPoolForm] = useState(false);
  const [showSpendingForm, setShowSpendingForm] = useState(false);
  const [showPersonForm, setShowPersonForm] = useState(false);
  const [editingCollection, setEditingCollection] = useState(null);
  const [editingSpending, setEditingSpending] = useState(null);
  const [collectionMenuAnchor, setCollectionMenuAnchor] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [filterPeriod, setFilterPeriod] = useState('');
  const [poolsRefreshKey, setPoolsRefreshKey] = useState(0);

  const fetchData = () => {
    setLoading(true);
    fetch('http://localhost:3000/api/collections')
      .then(res => res.json())
      .then(data => {
        setCollections(data);
        setLoading(false);
      });
    fetch('http://localhost:3000/api/people')
      .then(res => res.json())
      .then(data => setPeople(data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const theme = createTheme({
    palette: {
      mode: 'light',
      primary: { main: '#1976d2' },
      background: { default: '#f9f9f9' },
    },
    shape: { borderRadius: 10 },
    typography: { fontFamily: 'Inter, Roboto, Arial, sans-serif' }
  });

  const filteredCollections = collections.filter(col => {
    const matchesPeriod = !filterPeriod || col.period === filterPeriod;
    return matchesPeriod;
  });

  const formatAmount = (amount) => `$${Number(amount || 0).toFixed(2)}`;

  const getCollectionLabels = (collectionType) => {
    if (collectionType === 'savings_target') {
      return {
        primary: 'saved',
        amount: 'target'
      };
    }

    return {
      primary: 'left',
      amount: 'budgeted'
    };
  };

  const openCollectionMenu = (event, collection) => {
    event.stopPropagation();
    setCollectionMenuAnchor(event.currentTarget);
    setSelectedCollection(collection);
  };

  const closeCollectionMenu = () => {
    setCollectionMenuAnchor(null);
    setSelectedCollection(null);
  };

  const handleEditCollection = () => {
    setEditingCollection(selectedCollection);
    closeCollectionMenu();
  };

  const handleDeleteCollection = async () => {
    const collection = selectedCollection;
    closeCollectionMenu();
    if(collection && window.confirm('Delete this collection?')){
      await fetch(`http://localhost:3000/api/collections/${collection.id}`, {method:'DELETE'});
      fetchData();
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'background.default' }}>
        <TopNav 
          onCreateCollection={()=>setShowCollectionForm(true)} 
          onCreatePool={()=>setShowPoolForm(true)}
          onCreateSpending={()=>setShowSpendingForm(true)} 
          onAddPerson={()=>setShowPersonForm(true)} 
        />
        <Box sx={{ width: 'calc(100% - 220px)', ml: '220px', px: { xs: 1, sm: 2, md: 4 }, py: 2 }}>
          <Stack spacing={2} sx={{ width: '100%', maxWidth: 560, mx: 'auto' }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center" sx={{ mb: 1 }}>
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <Select
                  value={filterPeriod}
                  onChange={e => setFilterPeriod(e.target.value)}
                  displayEmpty
                  sx={{ py: 1, textAlign: 'left', alignItems: 'center' }}
                  renderValue={selected =>
                    selected
                      ? selected.charAt(0).toUpperCase() + selected.slice(1)
                      : <span style={{ color: '#6c6c6c', width: '100%', padding: '20px 0' }}>Period</span>
                  }
                >
                  <MenuItem value="" sx={{ textAlign: 'center' }}>Period</MenuItem>
                  <MenuItem value="daily">Daily</MenuItem>
                  <MenuItem value="weekly">Weekly</MenuItem>
                  <MenuItem value="fortnightly">Fortnightly</MenuItem>
                  <MenuItem value="monthly">Monthly</MenuItem>
                </Select>
              </FormControl>
            </Stack>
            {loading ? (
              <Typography>Loading collections...</Typography>
            ) : (
              <Stack spacing={2}>
                {filteredCollections.map((col) => {
                  const labels = getCollectionLabels(col.collection_type);
                  const primaryAmount = col.collection_type === 'savings_target'
                    ? Number(col.amount || 0) - Number(col.amount_left || 0)
                    : col.amount_left;
                  const progress = Math.max(0, Math.min(100, Number(col.progress) || 0));

                  return (
                    <Card
                      key={col.id}
                      variant="outlined"
                      sx={{
                        position: 'relative',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        transition: 'box-shadow 0.2s',
                        bgcolor: '#fff',
                        '&:hover': { boxShadow: 4 }
                      }}
                      onClick={e => {
                        // Prevent navigation if clicking card actions
                        if (e.target.closest('.collection-action-btn')) return;
                        navigate(`/collections/${col.id}`);
                      }}
                    >
                      <Box
                        sx={{
                          position: 'absolute',
                          inset: 0,
                          width: `${progress}%`,
                          bgcolor: '#e7dcff',
                          transition: 'width 0.5s',
                          zIndex: 0
                        }}
                      />
                      <CardContent sx={{ position: 'relative', zIndex: 1, '&:last-child': { pb: 2 } }}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={4}>
                          <Typography sx={{ minWidth: 0, flex: 1, fontWeight: 'bold' }}>{col.title}</Typography>
                          <Stack direction="row" spacing={1} alignItems="center" sx={{ flexShrink: 0 }}>
                            <Box sx={{ textAlign: 'right', minWidth: 128 }}>
                              <Typography sx={{ fontWeight: 700 }}>{formatAmount(primaryAmount)} {labels.primary}</Typography>
                              <Typography variant="body2" color="text.secondary">{formatAmount(col.amount)} {labels.amount}</Typography>
                            </Box>
                            <IconButton className="collection-action-btn" sx={{ color: '#000' }} onClick={e => openCollectionMenu(e, col)}>
                              <MoreVertIcon />
                            </IconButton>
                          </Stack>
                        </Stack>
                      </CardContent>
                    </Card>
                  );
                })}
                <Menu
                  anchorEl={collectionMenuAnchor}
                  open={Boolean(collectionMenuAnchor)}
                  onClose={closeCollectionMenu}
                  onClick={e => e.stopPropagation()}
                >
                  <MenuItem onClick={handleEditCollection}>Edit</MenuItem>
                  <MenuItem onClick={handleDeleteCollection}>Delete</MenuItem>
                </Menu>
              </Stack>
            )}
            <PoolsList refreshKey={poolsRefreshKey} filterPeriod={filterPeriod} />
          </Stack>
        </Box>
        <ModalForm open={showCollectionForm} onClose={()=>setShowCollectionForm(false)} title="Create Collection">
          <CollectionForm onCreated={()=>{setShowCollectionForm(false); fetchData();}} />
        </ModalForm>
        <ModalForm open={showPoolForm} onClose={()=>setShowPoolForm(false)} title="Create Pool">
          <PoolForm onCreated={()=>{setShowPoolForm(false); setPoolsRefreshKey(key => key + 1);}} />
        </ModalForm>
        <ModalForm open={showSpendingForm} onClose={()=>setShowSpendingForm(false)} title="Create Spending">
          <SpendingForm collections={collections} people={people} onCreated={()=>{setShowSpendingForm(false); fetchData();}} />
        </ModalForm>
        <ModalForm open={showPersonForm} onClose={()=>setShowPersonForm(false)} title="Add Person">
          <PersonForm onCreated={()=>{setShowPersonForm(false); fetchData();}} />
        </ModalForm>
        <ModalForm open={!!editingCollection} onClose={()=>setEditingCollection(null)} title="Edit Collection">
          {editingCollection && (
            <EditCollectionForm
              collection={editingCollection}
              onUpdated={()=>{setEditingCollection(null); fetchData();}}
              onCancel={()=>setEditingCollection(null)}
            />
          )}
        </ModalForm>
        <ModalForm open={!!editingSpending} onClose={()=>setEditingSpending(null)} title="Edit Spending">
          {editingSpending && (
            <EditSpendingForm
              spending={editingSpending}
              collections={collections}
              people={people}
              onUpdated={()=>{setEditingSpending(null); fetchData();}}
              onCancel={()=>setEditingSpending(null)}
            />
          )}
        </ModalForm>
      </Box>
    </ThemeProvider>
  );
}

export default App;
