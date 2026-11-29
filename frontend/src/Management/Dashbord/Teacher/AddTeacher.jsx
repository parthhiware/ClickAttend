import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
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

function getErrorMessage(error) {
  const responseData = error.response?.data;
  const responseErrors =
    responseData && typeof responseData === "object"
      ? Object.values(responseData).flat()
      : [];
  const message =
    typeof responseData === "string"
      ? responseData
      : responseData?.detail ||
        responseData?.message ||
        responseErrors.find((entry) => typeof entry === "string");

  return typeof message === "string"
    ? message
    : error.message || "Unable to add teacher.";
}

export default function AddTeacher() {
  const theme = useTheme();
  const { state } = useLocation();
  const departments = Array.isArray(state?.departments) ? state.departments : [];
  const subjects = Array.isArray(state?.subjects) ? state.subjects : [];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [departmentName, setDepartmentName] = useState("");
  const [subjectNames, setSubjectNames] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubjectChange = (event) => {
    const { value } = event.target;
    setSubjectNames(typeof value === "string" ? value.split(",") : value);
  };

  const handleAddTeacher = async () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !departmentName ||
      subjectNames.length === 0
    ) {
      setErrorMessage("Complete all fields and select at least one subject.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const { data } = await client.post("dashboard/management/edit_users", {
        role: "TEACHER",
        name: name.trim(),
        email: email.trim(),
        password,
        department_name: departmentName,
        subject_names: subjectNames,
      });
      setSuccessMessage(data.message || "Teacher added successfully.");
      setName("");
      setEmail("");
      setPassword("");
      setDepartmentName("");
      setSubjectNames([]);
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h2 className="mb-3">Add Teacher</h2>
      <div className="mb-3">
        <TextField
          id="teacher-name"
          label="Teacher Name"
          variant="outlined"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>
      <div className="mb-3">
        <FormControl sx={{ width: 223 }}>
          <InputLabel id="teacher-department-label">
            Teacher Department
          </InputLabel>
          <Select
            labelId="teacher-department-label"
            id="teacher-department"
            value={departmentName}
            label="Teacher Department"
            onChange={(event) => setDepartmentName(event.target.value)}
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
          <InputLabel id="teacher-subjects-label">Teacher Subjects</InputLabel>
          <Select
            labelId="teacher-subjects-label"
            id="teacher-subjects"
            multiple
            value={subjectNames}
            onChange={handleSubjectChange}
            input={<OutlinedInput label="Teacher Subjects" />}
            MenuProps={MenuProps}
          >
            {subjects.map((subject) => (
              <MenuItem
                key={subject.id}
                value={subject.name}
                style={{
                  fontWeight: subjectNames.includes(subject.name)
                    ? theme.typography.fontWeightMedium
                    : theme.typography.fontWeightRegular,
                }}
              >
                {subject.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <div className="mb-3">
        <TextField
          id="teacher-email"
          label="Teacher Email"
          type="email"
          variant="outlined"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>
      <div className="mb-4">
        <TextField
          id="teacher-password"
          label="Teacher Password"
          type="password"
          variant="outlined"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      <div className="d-flex justify-content-center">
        <Button
          variant="contained"
          onClick={handleAddTeacher}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Adding..." : "Add Teacher"}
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
