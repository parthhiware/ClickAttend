import * as React from "react";
import { useTheme } from "@mui/material/styles";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

const subjects = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Computer Science",
  "Data Structures",
  "Operating Systems",
  "Database Management",
  "Computer Networks",
];

function getStyles(subject, selectedSubjects, theme) {
  return {
    fontWeight: selectedSubjects.includes(subject)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

export default function AddStudent() {
  const theme = useTheme();
  const [selectedSubjects, setSelectedSubjects] = React.useState([]);

  const handleSubjectChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedSubjects(
      typeof value === "string" ? value.split(",") : value,
    );
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h2 className="mb-3">Add Student</h2>
      <div className="mb-3">
        <TextField
          id="outlined-basic"
          label="Student Name"
          variant="outlined"
        />
      </div>
      <div className="mb-3">
        <TextField id="outlined-basic" label="PRN" variant="outlined" />
      </div>
      <div className="mb-3">
        <TextField
          id="outlined-basic"
          label="Student Department"
          variant="outlined"
        />
      </div>
      <div className="mb-3">
        <FormControl sx={{ width: 223 }}>
          <InputLabel id="student-subject-label">Student Subject</InputLabel>
          <Select
            labelId="student-subject-label"
            id="student-subject"
            multiple
            value={selectedSubjects}
            onChange={handleSubjectChange}
            input={<OutlinedInput label="Student Subject" />}
            MenuProps={MenuProps}
          >
            {subjects.map((subject) => (
              <MenuItem
                key={subject}
                value={subject}
                style={getStyles(subject, selectedSubjects, theme)}
              >
                {subject}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <div className="mb-3">
        <TextField
          id="outlined-basic"
          label="Student Email"
          variant="outlined"
        />
      </div>
      <div className="mb-4">
        <TextField
          id="outlined-basic"
          label="Student password"
          variant="outlined"
        />
      </div>

      <div className="d-flex justify-content-center">
        <Button variant="contained">Add Student</Button>
      </div>
    </div>
  );
}