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
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';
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
  const { order, orderBy, onRequestSort } = props;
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
            </TableCell>
          );
        })}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  onRequestSort: PropTypes.func.isRequired,
  order: PropTypes.oneOf(['asc', 'desc']).isRequired,
  orderBy: PropTypes.string.isRequired,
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
      await client.patch('dashboard/teacher/mark_student_attendance', {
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
                      <IconButton
                        aria-label={`more options for ${row.studentName}`}
                        onClick={(e) => handleMoreButtonClick(e, row)}
                        sx={{
                          border: '1.5px solid #212529',
                          borderRadius: '10px',
                          px: 1.5,
                          py: 0.5,
                          gap: 0.6,
                          color: '#212529',
                          backgroundColor: '#ffffff',
                          '&:hover': {
                            backgroundColor: '#f8f9fa',
                          },
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: 'currentColor',
                          }}
                        />
                        <Box
                          component="span"
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: 'currentColor',
                          }}
                        />
                        <Box
                          component="span"
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: 'currentColor',
                          }}
                        />
                      </IconButton>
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
            onClick={handleSave}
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
        </Box>
      </Box>
    </Box>
  );
}