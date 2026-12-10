import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Popover from '@mui/material/Popover';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import MenuList from '@mui/material/MenuList';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import MenuItem, { menuItemClasses } from '@mui/material/MenuItem';

import { stageLabel } from 'src/utils/stage-labels';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import type { BatchStagesInterface } from './view';

// ----------------------------------------------------------------------

type UserTableRowProps = {
  row: BatchStagesInterface;
  selected: boolean;
  onSelectRow: () => void;
};

export function BatchStagesTableRow({ row, selected, onSelectRow }: UserTableRowProps) {
  const navigate = useNavigate();
  const { batchId } = useParams();
  const [openModal, setOpenModal] = useState(false);
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);

  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  const handleOpenModal = () => {
    setOpenModal(true);
    handleClosePopover();
  };

  const handleViewBatchStages = useCallback(() => {
    handleClosePopover();
    navigate(`/batches/${batchId}/batch-stages/${row.id}`);
  }, [navigate, row.id, handleClosePopover, batchId]);

  return (
    <>
      <TableRow hover tabIndex={-1} role="checkbox" selected={selected}>
        <TableCell padding="checkbox">
          <Checkbox disableRipple checked={selected} onChange={onSelectRow} />
        </TableCell>

        <TableCell component="th" scope="row">
          <Box
            onClick={handleViewBatchStages}
            sx={{
              gap: 2,
              display: 'flex',
              alignItems: 'center',
              color: '#1877F2',
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            {row.initial_pigs}
          </Box>
        </TableCell>
        <TableCell><Label color={(row.stage_type === 'pre-nursery' ? 'primary' : row.stage_type === 'growing' ? 'secondary' : 'info')}>{stageLabel(row.stage_type)}</Label></TableCell>
        <TableCell><Label color={(row.status === 'pending' ? 'warning' : row.status === 'in_progress' ? 'primary' : 'success')}>{row.status}</Label></TableCell>
        <TableCell align="right">
          <IconButton onClick={handleOpenPopover}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </TableCell>
      </TableRow>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MenuList
          disablePadding
          sx={{
            p: 0.5,
            gap: 0.5,
            width: 140,
            display: 'flex',
            flexDirection: 'column',
            [`& .${menuItemClasses.root}`]: {
              px: 1,
              gap: 2,
              borderRadius: 0.75,
              [`&.${menuItemClasses.selected}`]: { bgcolor: 'action.selected' },
            },
          }}
        >
          <MenuItem onClick={handleOpenModal} sx={{
            '&:hover': {
              color: '#1877F2',
              cursor: 'pointer',
            },
          }}>
            <Iconify icon="mingcute:add-line" />
            Crear etapa
          </MenuItem>

          <MenuItem onClick={handleViewBatchStages} sx={{
            '&:hover': {
              color: '#1877F2',
              cursor: 'pointer',
            },
          }}>
            <Iconify icon="solar:eye-bold" />
            Ver
          </MenuItem>
        </MenuList>
      </Popover>
      {/* <CreateBatchStageModal 
        batchId={row.id} 
        open={openModal} 
        onClose={() => setOpenModal(false)} 
      /> */}
    </>
  );
}
