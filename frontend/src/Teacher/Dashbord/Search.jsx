
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import 'react-datepicker/dist/react-datepicker.css';

import Alert from '@mui/material/Alert';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Button from '@mui/material/Button';
import client from '../../utils/client';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      },
    },
  },
};

const MyDatePicker = ({ input = {}, meta = {} }) => {
  const [internalDate, setInternalDate] = useState(null);
  const { touched = false, error = '' } = meta || {};

  const hasExternalInput = typeof input.onChange === 'function';

  const selectedDate = hasExternalInput
    ? input.value
      ? moment(input.value).toDate()
      : null
    : internalDate;

  const handleDateChange = (date) => {
    if (hasExternalInput) {
      input.onChange(date);
    } else {
      setInternalDate(date);
    }
  };

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', margin: '8px' }}>
      <DatePicker
        selected={selectedDate}
        onChange={handleDateChange}
        dateFormat="yyyy-MM-dd"
        placeholderText="Pick the Date"
        className="form-control form-control-sm"
      />

      {touched && error && <span className="error">{error}</span>}
    </div>
  );
};

MyDatePicker.propTypes = {
  input: PropTypes.shape({
    value: PropTypes.any,
    onChange: PropTypes.func,
  }),
  meta: PropTypes.shape({
    touched: PropTypes.bool,
    error: PropTypes.string,
  }),
};

export default function Search({
  department: departmentName = '',
  subjects = [],
  isLoadingTeacherData = false,
  teacherDataError = '',
  onSearchClick,
  onPrintClick,
}) {
  const [department, setDepartment] = useState('');
  const [subject, setSubject] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  useEffect(() => {
    setDepartment(departmentName);
  }, [departmentName]);

  // Department handler
  const handleDepartmentChange = (event) => {
    setDepartment(event.target.value);
    setSubject('');
  };

  // Subject handler
  const handleSubjectChange = (event) => {
    setSubject(event.target.value);
  };

  // Search handler
  const handleSearch = async () => {
    const date = selectedDate ? moment(selectedDate).format('YYYY-MM-DD') : '';

    if (!department || !subject || !date) {
      setSearchError('Select a department, subject, and date before searching');
      return;
    }

    setIsSearching(true);
    setSearchError('');

    try {
      const { data } = await client.get('dashboard/teacher/students', {
        params: { department, subject, date },
      });
      const students = Array.isArray(data) ? data : data?.students;

      if (!Array.isArray(students)) {
        throw new Error('Invalid student data received from the server.');
      }

      if (
        !Number.isInteger(data?.department_id) ||
        !Number.isInteger(data?.subject_id)
      ) {
        throw new Error('The server did not return department and subject IDs.');
      }

      onSearchClick?.(students, {
        departmentId: data.department_id,
        subjectId: data.subject_id,
        date,
        department,
        subject,
      });
    } catch (error) {
      const responseMessage =
        error.response?.data?.detail || error.response?.data?.error;
      setSearchError(
        typeof responseMessage === 'string'
          ? responseMessage
          : error.message || 'Unable to load students.',
      );
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="d-flex flex-column gap-2 w-100">
      {teacherDataError && <Alert severity="error">{teacherDataError}</Alert>}
      {searchError && <Alert severity="error">{searchError}</Alert>}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}>
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            flexWrap: 'wrap',
            border: '1.5px solid #dee2e6',
            borderRadius: '12px',
            padding: '12px 16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
            }}
          >
            {/* Department */}
            <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
              <InputLabel id="department-label">Department</InputLabel>
              <Select
                labelId="department-label"
                id="department"
                value={department}
                label="Department"
                disabled={isLoadingTeacherData || !departmentName}
                onChange={handleDepartmentChange}
                MenuProps={MenuProps}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {departmentName && (
                  <MenuItem value={departmentName}>{departmentName}</MenuItem>
                )}
              </Select>
            </FormControl>

            {/* Subject */}
            <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
              <InputLabel id="subject-label">Subject</InputLabel>
              <Select
                labelId="subject-label"
                id="subject"
                value={subject}
                label="Subject"
                disabled={
                  isLoadingTeacherData || !department || subjects.length === 0
                }
                onChange={handleSubjectChange}
                MenuProps={MenuProps}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {subjects.map((subjectName) => (
                  <MenuItem key={subjectName} value={subjectName}>
                    {subjectName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Date */}
            <MyDatePicker
              input={{
                value: selectedDate,
                onChange: (date) => setSelectedDate(date),
              }}
            />
          </div>

          {/* Search Button */}
          <Button
            variant="outlined"
            onClick={handleSearch}
            disabled={isSearching || isLoadingTeacherData}
            sx={{ fontWeight: 500 }}
          >
            {isSearching ? 'Searching...' : 'Search'}
          </Button>
        </div>

        {/* Freeze and Print */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            border: '1.5px solid #dee2e6',
            borderRadius: '12px',
            padding: '12px 16px',
            flexShrink: 0,
          }}
        >
          <div className="d-flex gap-2">
            <Button
              variant="outlined"
              sx={{ borderRadius: '8px', boxShadow: 'none' }}
              onClick={() => onPrintClick?.({ department, subject })}
              disabled={!department || !subject || isLoadingTeacherData}
            >
              PRINT
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
