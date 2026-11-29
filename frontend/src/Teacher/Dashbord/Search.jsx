
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import 'react-datepicker/dist/react-datepicker.css';

import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Button from '@mui/material/Button';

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
        dateFormat="dd-MM-yyyy"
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

export default function Search({ onSearchClick }) {
  const [department, setDepartment] = useState('');
  const [subject, setSubject] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);

  // Department handler
  const handleDepartmentChange = (event) => {
    setDepartment(event.target.value);
  };

  // Subject handler
  const handleSubjectChange = (event) => {
    setSubject(event.target.value);
  };

  // Search handler
  const handleSearch = () => {
    if (onSearchClick) {
      onSearchClick({
        department,
        subject,
        date: selectedDate,
      });
    }
  };

  return (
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          
          {/* Department */}
          <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
            <InputLabel id="department-label">Department</InputLabel>

            <Select
              labelId="department-label"
              id="department"
              value={department}
              label="Department"
              onChange={handleDepartmentChange}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              <MenuItem value={10}>Ten</MenuItem>
              <MenuItem value={20}>Twenty</MenuItem>
              <MenuItem value={30}>Thirty</MenuItem>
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
              onChange={handleSubjectChange}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              <MenuItem value={10}>Ten</MenuItem>
              <MenuItem value={20}>Twenty</MenuItem>
              <MenuItem value={30}>Thirty</MenuItem>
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
          sx={{ fontWeight: 500 }}
        >
          Search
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
          <Button variant="outlined" sx={{ borderRadius: '8px', boxShadow: 'none' }}>
            PRINT
          </Button>
        </div>
      </div>
    </div>
  );
}
