import * as React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Paper from '@mui/material/Paper';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import { visuallyHidden } from '@mui/utils';
import client from '../../utils/client';

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

function getComparator(order, orderBy) {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

const headCells = [
  {
    id: 'prn',
    label: 'PRN',
    sortable: true,
  },
  {
    id: 'studentName',
    label: 'Student Name',
    sortable: true,
  },
  {
    id: 'present',
    label: 'Attendance Marking',
    sortable: true,
  },
  {
    id: 'more',
    label: 'More',
    sortable: false,
  },
];

function EnhancedTableHead(props) {
  const {
    order,
    orderBy,
    onRequestSort,
    onSelectAll,
    allSelected,
    someSelected,
    isEditing,
    hasRows,
  } = props;
  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow>
        {headCells.map((headCell, idx) => {
          const isLastColumn = idx === headCells.length - 1;

          return (
            <TableCell
              key={headCell.id}
              align="center"
              sortDirection={headCell.sortable && orderBy === headCell.id ? order : false}
              sx={{
                backgroundColor: '#ffffff',
                borderRight: isLastColumn ? 'none' : '1.5px solid #dee2e6',
                borderBottom: '1.5px solid #dee2e6',
                fontWeight: 700,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {headCell.sortable ? (
                  <TableSortLabel
                    active={orderBy === headCell.id}
                    direction={orderBy === headCell.id ? order : 'asc'}
                    onClick={createSortHandler(headCell.id)}
                    sx={{ fontWeight: 700 }}
                  >
                    {headCell.label}
                    {orderBy === headCell.id ? (
                      <Box component="span" sx={visuallyHidden}>
                        {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                      </Box>
                    ) : null}
                  </TableSortLabel>
                ) : (
                  headCell.label
                )}
                {headCell.id === 'present' && (
                  <Box
                    component="label"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      ml: 1,
                    }}
                  >
                    <Checkbox
                      size="small"
                      checked={allSelected}
                      indeterminate={someSelected}
                      disabled={!isEditing || !hasRows}
                      onClick={(event) => event.stopPropagation()}
                      onChange={onSelectAll}
                      slotProps={{
                        input: { 'aria-label': 'Select all attendance' },
                      }}
                    />
                    <Box component="span">All</Box>
                  </Box>
                )}
              </Box>
            </TableCell>
          );
        })}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  onRequestSort: PropTypes.func.isRequired,
  onSelectAll: PropTypes.func.isRequired,
  order: PropTypes.oneOf(['asc', 'desc']).isRequired,
  orderBy: PropTypes.string.isRequired,
  allSelected: PropTypes.bool.isRequired,
  someSelected: PropTypes.bool.isRequired,
  isEditing: PropTypes.bool.isRequired,
  hasRows: PropTypes.bool.isRequired,
};

export default function VerticalScrollDemo({
  onMoreClick,
  rows: tableRows = null,
  attendanceContext,
}) {
  const [order, setOrder] = React.useState('asc');
  const [orderBy, setOrderBy] = React.useState('prn');
  const initialSelected = React.useMemo(
    () => (tableRows ?? []).filter((row) => row.present).map((row) => row.id),
    [tableRows],
  );
  const [selection, setSelection] = React.useState({
    rows: tableRows,
    ids: initialSelected,
  });
  const selected =
    selection.rows === tableRows ? selection.ids : initialSelected;
  const [editingState, setEditingState] = React.useState({
    rows: tableRows,
    isEditing: true,
  });
  const isEditing =
    editingState.rows === tableRows ? editingState.isEditing : true;
  const [isSaving, setIsSaving] = React.useState(false);
  const [saveError, setSaveError] = React.useState('');
  const [isSaveDialogOpen, setIsSaveDialogOpen] = React.useState(false);
  const allSelected =
    (tableRows ?? []).length > 0 &&
    (tableRows ?? []).every((row) => selected.includes(row.id));
  const someSelected =
    !allSelected && (tableRows ?? []).some((row) => selected.includes(row.id));

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleToggleRow = (id) => {
    if (!isEditing) return;
    setSelection((previous) => {
      const currentIds =
        previous.rows === tableRows ? previous.ids : initialSelected;
      return {
        rows: tableRows,
        ids: currentIds.includes(id)
          ? currentIds.filter((item) => item !== id)
          : [...currentIds, id],
      };
    });
  };

  const handleSelectAll = () => {
    if (!isEditing) return;
    setSelection({
      rows: tableRows,
      ids: allSelected ? [] : (tableRows ?? []).map((row) => row.id),
    });
  };

  const handleMoreButtonClick = (event, row) => {
    event.stopPropagation();
    if (onMoreClick) {
      onMoreClick(row);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveError('');

    try {
      await client.post('dashboard/teacher/mark_student_attendance', {
        presenty: tableRows.map((row) => ({
          date: attendanceContext.date,
          department_id: attendanceContext.departmentId,
          subject_id: attendanceContext.subjectId,
          student_id: row.id,
          status: selected.includes(row.id) ? 'P' : 'A',
        })),
      });
      setEditingState({ rows: tableRows, isEditing: false });
    } catch (error) {
      const responseMessage =
        error.response?.data?.detail || error.response?.data?.error;
      setSaveError(
        typeof responseMessage === 'string'
          ? responseMessage
          : error.message || 'Unable to save attendance.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmSave = async () => {
    setIsSaveDialogOpen(false);
    await handleSave();
  };

  const sortedRows = React.useMemo(
    () => [...(tableRows ?? [])].sort(getComparator(order, orderBy)),
    [tableRows, order, orderBy],
  );

  if (tableRows === null) {
    return (
      <Box sx={{ width: '100%', py: 4, textAlign: 'center' }}>
        Please select department, subject and date.
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      {saveError && <Alert severity="error" sx={{ mb: 2 }}>{saveError}</Alert>}
      <Paper
        sx={{
          width: '100%',
          mb: 2,
          border: '1.5px solid #dee2e6',
          borderRadius: '16px',
          boxShadow: 'none',
          overflow: 'hidden',
        }}
      >
        <TableContainer
          sx={{
            maxHeight: 340,
            overflowY: 'auto',
            boxShadow: 'none',
          }}
        >
          <Table stickyHeader sx={{ minWidth: 650 }} aria-label="attendance table">
            <EnhancedTableHead
              order={order}
              orderBy={orderBy}
              onRequestSort={handleRequestSort}
              onSelectAll={handleSelectAll}
              allSelected={allSelected}
              someSelected={someSelected}
              isEditing={isEditing}
              hasRows={(tableRows ?? []).length > 0}
            />
            <TableBody>
              {sortedRows.map((row, index) => {
                const isItemSelected = selected.includes(row.id);
                const labelId = `attendance-checkbox-${index}`;
                const isLastRow = index === sortedRows.length - 1;

                return (
                  <TableRow
                    hover={isEditing}
                    onClick={() => handleToggleRow(row.id)}
                    tabIndex={-1}
                    key={row.id}
                    sx={{ cursor: isEditing ? 'pointer' : 'default' }}
                  >
                    <TableCell
                      component="th"
                      id={labelId}
                      scope="row"
                      align="center"
                      sx={{
                        borderRight: '1.5px solid #dee2e6',
                        borderBottom: isLastRow ? 'none' : '1.5px solid #dee2e6',
                      }}
                    >
                      {row.prn}
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{
                        borderRight: '1.5px solid #dee2e6',
                        borderBottom: isLastRow ? 'none' : '1.5px solid #dee2e6',
                      }}
                    >
                      {row.studentName}
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{
                        borderRight: '1.5px solid #dee2e6',
                        borderBottom: isLastRow ? 'none' : '1.5px solid #dee2e6',
                      }}
                    >
                      <Checkbox
                        color="primary"
                        checked={isItemSelected}
                        disabled={!isEditing}
                        onClick={(e) => e.stopPropagation()}
                        onChange={() => handleToggleRow(row.id)}
                        slotProps={{
                          input: { 'aria-labelledby': labelId },
                        }}
                      />
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{
                        borderBottom: isLastRow ? 'none' : '1.5px solid #dee2e6',
                      }}
                    >
                      <Button
                        variant="outlined"
                        onClick={(e) => handleMoreButtonClick(e, row)}
                      >
                        View more...
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 2,
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
       

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              border: '1.5px solid #dee2e6',
              borderRadius: '12px',
              px: 3,
              py: 1,
              fontWeight: 500,
            }}
          >
            total present: {selected.length}
          </Box>
          <Button
            variant="outlined"
            onClick={() => setIsSaveDialogOpen(true)}
            disabled={isSaving || !isEditing || !attendanceContext}
            sx={{
              border: '1.5px solid #dee2e6',
              borderRadius: '12px',
              boxShadow: 'none',
              px: 3,
              py: 1,
              textTransform: 'lowercase',
            }}
          >
            {isSaving ? 'saving...' : 'save'}
          </Button>
          <Dialog
            open={isSaveDialogOpen}
            onClose={() => setIsSaveDialogOpen(false)}
            aria-labelledby="save-attendance-dialog-title"
            aria-describedby="save-attendance-dialog-description"
            role="alertdialog"
          >
            <DialogTitle id="save-attendance-dialog-title">
              Sure to save the attendance?
            </DialogTitle>
            <DialogActions>
              <Button onClick={() => setIsSaveDialogOpen(false)} autoFocus>
                No
              </Button>
              <Button onClick={handleConfirmSave}>Yes</Button>
            </DialogActions>
          </Dialog>
        </Box>
      </Box>
    </Box>
  );
}