import React from 'react';
import {
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Typography
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 220;

export default function TopNav({ onCreateCollection, onCreatePool, onCreateSpending, onAddPerson }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [createAnchor, setCreateAnchor] = React.useState(null);
  const isCollectionDetail = /^\/collections\/[\w-]+$/.test(location.pathname);
  const createOptions = [
    !isCollectionDetail && onCreateCollection && { label: 'Budget', onClick: onCreateCollection },
    onCreatePool && { label: 'Pool', onClick: onCreatePool },
    onCreateSpending && { label: 'Spending', onClick: onCreateSpending },
    onAddPerson && { label: 'Person', onClick: onAddPerson }
  ].filter(Boolean);

  const handleCreateClick = (callback) => {
    setCreateAnchor(null);
    callback();
  };

  return (
    <>
      <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            p: 2
          }
        }}
      >
        <Typography
          variant="h6"
          sx={{ cursor: 'pointer', mb: 2, lineHeight: 1.2 }}
          onClick={() => navigate('/')}
        >
          Money Tracker
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <List disablePadding>
          <ListItemButton onClick={() => navigate('/')}>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
          <ListItemButton onClick={() => navigate('/spendings')}>
            <ListItemText primary="Spendings" />
          </ListItemButton>
        </List>
        {createOptions.length > 0 && (
          <Box sx={{ mt: 1, ml: 1 }}> 
            <Button
              variant="outlined"
              sx={{ color: 'text.primary', borderColor: 'divider' }}
              onClick={e => setCreateAnchor(e.currentTarget)}
            >
              Create
            </Button>
            <Menu
              anchorEl={createAnchor}
              open={Boolean(createAnchor)}
              onClose={() => setCreateAnchor(null)}
            >
              {createOptions.map(option => (
                <MenuItem key={option.label} onClick={() => handleCreateClick(option.onClick)}>
                  {option.label}
                </MenuItem>
              ))}
            </Menu>
          </Box>
        )}
      </Drawer>
    </>
  );
}
