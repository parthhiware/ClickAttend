import { useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import { useTheme } from "@mui/material/styles";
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

function getSubjectStyles(subjectName, selectedSubjectNames, theme) {
  return {
    fontWeight: selectedSubjectNames.includes(subjectName)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

function getErrorMessage(error, fallback) {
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

  return typeof responseMessage === "string"
    ? responseMessage
    : error.message || fallback;
}

export default function UpdateStudent() {
  const theme = useTheme();
  const [prn, setPrn] = useState("");
  const [student, setStudent] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({
    name: "",
    roll_no: "",
    department_name: "",
    subject_names: [],
    email: "",
    password: "",
  });
  const [isSearching, setIsSearching] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSearch = async () => {
    const searchPrn = prn.trim();
    if (!searchPrn) {
      setErrorMessage("Enter a PRN to search.");
      return;
    }

    setIsSearching(true);
    setStudent(null);
    setNotFound(false);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const { data } = await client.get("dashboard/management/edit_users", {
        params: {
          role: "STUDENT",
          roll_no: searchPrn,
        },
      });
      const studentData = data.student || data;
      if (
        !studentData.name ||
        !Array.isArray(data.department) ||
        !Array.isArray(data.subject)
      ) {
        throw new Error("The server returned incomplete student or dropdown data.");
      }

      setStudent(studentData);
      setDepartments(data.department);
      setSubjects(data.subject);
      setForm({
        name: studentData.name,
        roll_no: String(studentData.roll_no),
        department_name: studentData.department_name || "",
        subject_names: Array.isArray(studentData.subject_names)
          ? studentData.subject_names
          : [],
        password: "",
        email: studentData.email || "",
      });
    } catch (error) {
      if (error.response?.status === 404) {
        setNotFound(true);
      } else {
        setErrorMessage(getErrorMessage(error, "Unable to search for student."));
      }
    } finally {
      setIsSearching(false);
    }
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubjectChange = (event) => {
    const { value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      subject_names: typeof value === "string" ? value.split(",") : value,
    }));
  };

  const handleUpdate = async () => {
    const subjectNames = form.subject_names;

    if (
      !form.name.trim() ||
      !form.roll_no.trim() ||
      !form.department_name.trim() ||
      subjectNames.length === 0 ||
      !form.email.trim()
    ) {
      setErrorMessage("Complete all student fields and provide at least one subject.");
      return;
    }

    setIsUpdating(true);
    setErrorMessage("");
    setSuccessMessage("");

    const updateData = {
      role: "STUDENT",
      student_id: student.id,
      name: form.name.trim(),
      roll_no: form.roll_no.trim(),
      department_name: form.department_name.trim(),
      subject_names: subjectNames,
      email: form.email.trim(),
    };
    if (form.password) {
      updateData.password = form.password;
    }

    try {
      const { data } = await client.patch(
        "dashboard/management/edit_users",
        updateData,
      );
      setSuccessMessage(data.message || "Student updated successfully.");
      setPrn(form.roll_no);
      setForm((currentForm) => ({ ...currentForm, password: "" }));
    } catch (error) {
      setErrorMessage(getErrorMessage(error, "Unable to update student."));
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h2 className="mb-3">Update Student</h2>
      <div className="d-flex align-items-start gap-2 mb-3">
        <TextField
          id="student-search-prn"
          label="PRN"
          variant="outlined"
          value={prn}
          onChange={(event) => setPrn(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              handleSearch();
            }
          }}
        />
        <Button
          variant="contained"
          onClick={handleSearch}
          disabled={isSearching}
          sx={{ minHeight: 56 }}
        >
          {isSearching ? "Searching..." : "Search"}
        </Button>
      </div>

      {notFound && (
        <Alert severity="info" className="mb-3">
          Student with PRN {prn.trim()} is not present.
        </Alert>
      )}
      {errorMessage && (
        <Alert severity="error" className="mb-3">
          {errorMessage}
        </Alert>
      )}
      {successMessage && (
        <Alert severity="success" className="mb-3">
          {successMessage}
        </Alert>
      )}

      {student && (
        <>
          <div className="mb-3">
            <TextField
              id="student-name"
              name="name"
              label="Student Name"
              variant="outlined"
              value={form.name}
              onChange={handleFormChange}
            />
          </div>
          <div className="mb-3">
            <TextField
              id="student-prn"
              name="roll_no"
              label="PRN"
              variant="outlined"
              value={form.roll_no}
              onChange={handleFormChange}
            />
          </div>
          <div className="mb-3">
            <FormControl sx={{ width: 223 }}>
              <InputLabel id="student-department-label">
                Student Department
              </InputLabel>
              <Select
                labelId="student-department-label"
                id="student-department"
                name="department_name"
                value={form.department_name}
                label="Student Department"
                onChange={handleFormChange}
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
              <InputLabel id="student-subjects-label">
                Student Subjects
              </InputLabel>
              <Select
                labelId="student-subjects-label"
                id="student-subjects"
                multiple
                value={form.subject_names}
                onChange={handleSubjectChange}
                input={<OutlinedInput label="Student Subjects" />}
                MenuProps={MenuProps}
              >
                {subjects.map((subject) => (
                  <MenuItem
                    key={subject.id}
                    value={subject.name}
                    style={getSubjectStyles(
                      subject.name,
                      form.subject_names,
                      theme,
                    )}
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
              name="email"
              label="Student Email"
              type="email"
              variant="outlined"
              value={form.email}
              onChange={handleFormChange}
            />
          </div>
          <div className="mb-4">
            <TextField
              id="student-password"
              name="password"
              label="New Password"
              type="password"
              helperText="Leave blank to keep the current password."
              variant="outlined"
              value={form.password}
              onChange={handleFormChange}
            />
          </div>
          <div className="d-flex justify-content-center">
            <Button
              variant="contained"
              onClick={handleUpdate}
              disabled={isUpdating}
            >
              {isUpdating ? "Updating..." : "Update Student"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
