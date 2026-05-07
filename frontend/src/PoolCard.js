import React from 'react';
import { Box, Card, Stack, CardContent, Typography, IconButton, Menu, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

export default function PoolCard({ pool, onEdit, onDelete, onClick }) {
  const [menuAnchor, setMenuAnchor] = React.useState(null);
  const formatAmount = (amount) => `$${Number(amount || 0).toFixed(2)}`;

  const openMenu = (event) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
  };

  const closeMenu = () => {
    setMenuAnchor(null);
  };

  const handleEdit = () => {
    closeMenu();
    onEdit && onEdit(pool);
  };

  const handleDelete = () => {
    closeMenu();
    onDelete && onDelete(pool);
  };

  return (
    <Card variant="outlined" sx={{ cursor: 'pointer', transition: 'box-shadow 0.2s', '&:hover': { boxShadow: 4 } }} onClick={onClick}>
      <CardContent sx={{ '&:last-child': { pb: 2 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={4}>
          <Typography sx={{ minWidth: 0, flex: 1, fontWeight: 'bold' }}>{pool.title}</Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ flexShrink: 0 }}>
            <Box sx={{ textAlign: 'right', minWidth: 128 }}>
              <Typography sx={{ fontWeight: 700 }}>{formatAmount(pool.total_spent)} spent</Typography>
              <Typography variant="body2" color="text.secondary">{pool.period}</Typography>
            </Box>
            <IconButton className="pool-action-btn" sx={{ color: '#000' }} onClick={openMenu}>
              <MoreVertIcon />
            </IconButton>
            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={closeMenu}
              onClick={e => e.stopPropagation()}
            >
              <MenuItem onClick={handleEdit}>Edit</MenuItem>
              <MenuItem onClick={handleDelete}>Delete</MenuItem>
            </Menu>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
