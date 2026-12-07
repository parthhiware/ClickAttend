import React, { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import client from '../../utils/client';

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function getErrorMessage(error) {
  const responseData = error.response?.data;

  if (responseData instanceof Blob) {
    const responseText = await responseData.text();
    try {
      const parsedResponse = JSON.parse(responseText);
      return parsedResponse.detail || parsedResponse.error || error.message;
    } catch {
      return error.message || 'Unable to download the attendance report.';
    }
  }

  return (
    responseData?.detail ||
    responseData?.error ||
    error.message ||
    'Unable to download the attendance report.'
  );
}

export default function Print({ reportContext, onBack }) {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  const handleDownload = async () => {
    if (!fromDate || !toDate) {
      setDownloadError('Select both a From date and a To date.');
      return;
    }

    if (fromDate > toDate) {
      setDownloadError('The From date must be on or before the To date.');
      return;
    }

    if (!reportContext?.department || !reportContext?.subject) {
      setDownloadError('Select a department and subject first.');
      return;
    }

    setIsDownloading(true);
    setDownloadError('');

    try {
      const { data } = await client.get(
        'dashboard/teacher/student_attendance_pdf',
        {
          params: {
            department_name: reportContext.department,
            subject_name: reportContext.subject,
            start_date: formatDate(fromDate),
            end_date: formatDate(toDate),
          },
          responseType: 'blob',
        },
      );
      const downloadUrl = URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `attendance_report_${formatDate(fromDate)}_${formatDate(toDate)}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    } catch (error) {
      setDownloadError(await getErrorMessage(error));
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        width: '100%',
        p: 2,
        border: '1.5px solid #dee2e6',
        borderRadius: '12px',
      }}
    >
      {downloadError && <Alert severity="error">{downloadError}</Alert>}
      {onBack && (
        <Button
          variant="text"
          onClick={onBack}
          sx={{ alignSelf: 'flex-start' }}
        >
          Back
        </Button>
      )}
      <Box sx={{ display: 'flex', alignItems: 'end', flexWrap: 'wrap', gap: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <label htmlFor="attendance-from-date">From</label>
          <DatePicker
            id="attendance-from-date"
            selected={fromDate}
            onChange={setFromDate}
            selectsStart
            startDate={fromDate}
            endDate={toDate}
            maxDate={toDate || undefined}
            dateFormat="dd-MM-yyyy"
            placeholderText="Select start date"
            className="form-control"
          />
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <label htmlFor="attendance-to-date">To</label>
          <DatePicker
            id="attendance-to-date"
            selected={toDate}
            onChange={setToDate}
            selectsEnd
            startDate={fromDate}
            endDate={toDate}
            minDate={fromDate || undefined}
            dateFormat="dd-MM-yyyy"
            placeholderText="Select end date"
            className="form-control"
          />
        </Box>
        <Button
          variant="contained"
          onClick={handleDownload}
          disabled={isDownloading}
        >
          {isDownloading ? 'Downloading...' : 'Download PDF'}
        </Button>
      </Box>
    </Box>
  );
}