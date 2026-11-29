import * as React from "react";
import { useTheme } from "@mui/material/styles";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import { useLocation } from "react-router-dom";
import client from "../../../utils/client";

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

function getStyles(subject, selectedSubjects, theme) {
  return {
    fontWeight: selectedSubjects.includes(subject)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

export default function AddStudent() {
  const theme = useTheme();
  const { state } = useLocation();
  const departments = Array.isArray(state?.departments) ? state.departments : [];
  const subjects = Array.isArray(state?.subjects) ? state.subjects : [];
  const [studentName, setStudentName] = React.useState("");
  const [prn, setPrn] = React.useState("");
  const [selectedDepartment, setSelectedDepartment] = React.useState("");
  const [selectedSubjects, setSelectedSubjects] = React.useState([]);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");
  const [successMessage, setSuccessMessage] = React.useState("");

  const handleDepartmentChange = (event) => {
    setSelectedDepartment(event.target.value);
  };

  const handleSubjectChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedSubjects(
      typeof value === "string" ? value.split(",") : value,
    );
  };

  const handleAddStudent = async () => {
    if (
      !studentName.trim() ||
      !prn.trim() ||
      !selectedDepartment ||
      selectedSubjects.length === 0 ||
      !email.trim() ||
      !password
    ) {
      setErrorMessage("Please complete all fields and select at least one subject.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const { data } = await client.post("dashboard/management/edit_users", {
        role: "STUDENT",
        name: studentName.trim(),
        roll_no: prn.trim(),
        department_name: selectedDepartment,
        subject_names: selectedSubjects,
        email: email.trim(),
        password,
      });

      setSuccessMessage(data.message || "Student added successfully.");
      setStudentName("");
      setPrn("");
      setSelectedDepartment("");
      setSelectedSubjects([]);
      setEmail("");
      setPassword("");
    } catch (error) {
      const responseData = error.response?.data;
      const responseErrors =
        responseData && typeof responseData === "object"
          ? Object.values(responseData).flat()
          : [];
      const responseMessage =
        typeof responseData === "string"
          ? responseData
          : responseData?.detail ||
            responseData?.message ||
            responseErrors.find((message) => typeof message === "string");
      setErrorMessage(
        typeof responseMessage === "string"
          ? responseMessage
          : error.message || "Unable to add student.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h2 className="mb-3">Add Student</h2>
      <div className="mb-3">
        <TextField
          id="student-name"
          label="Student Name"
          variant="outlined"
          value={studentName}
          onChange={(event) => setStudentName(event.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <TextField
          id="student-prn"
          label="PRN"
          variant="outlined"
          value={prn}
          onChange={(event) => setPrn(event.target.value)}
          required
        />
      </div>
      <div className="mb-3">
        <FormControl sx={{ width: 223 }}>
          <InputLabel id="student-department-label">Student Department</InputLabel>
          <Select
            labelId="student-department-label"
            id="student-department"
            value={selectedDepartment}
            label="Student Department"
            onChange={handleDepartmentChange}
          >
            {departments.map((department) => (
              <MenuItem key={department.id} value={department.name}>
                {department.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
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
                key={subject.id}
                value={subject.name}
                style={getStyles(subject.name, selectedSubjects, theme)}
              >
                {subject.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <div className="mb-3">
        <TextField
          id="student-email"
          label="Student Email"
          variant="outlined"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>
      <div className="mb-4">
        <TextField
          id="student-password"
          label="Student Password"
          variant="outlined"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </div>

      <div className="d-flex justify-content-center">
        <Button
          variant="contained"
          onClick={handleAddStudent}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Adding..." : "Add Student"}
        </Button>
      </div>
      {successMessage && (
        <Alert severity="success" className="mt-3">
          {successMessage}
        </Alert>
      )}
      {errorMessage && (
        <Alert severity="error" className="mt-3">
          {errorMessage}
        </Alert>
      )}
    </div>
  );
}