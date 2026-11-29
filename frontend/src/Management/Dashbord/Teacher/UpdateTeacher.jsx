import { useState } from "react";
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

function getErrorMessage(error, fallback) {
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
    : error.message || fallback;
}

export default function UpdateTeacher() {
  const theme = useTheme();
  const [emailSearch, setEmailSearch] = useState("");
  const [teacher, setTeacher] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({
    name: "",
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
    const email = emailSearch.trim();
    if (!email) {
      setErrorMessage("Enter a teacher email to search.");
      return;
    }

    setIsSearching(true);
    setTeacher(null);
    setNotFound(false);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const { data } = await client.get("dashboard/management/edit_users", {
        params: {
          role: "TEACHER",
          email,
        },
      });
      if (
        !data.teacher_id ||
        !Array.isArray(data.departments) ||
        !Array.isArray(data.subjects)
      ) {
        throw new Error("The server returned incomplete teacher data.");
      }

      setTeacher(data);
      setDepartments(data.departments);
      setSubjects(data.subjects);
      setForm({
        name: data.name,
        department_name: data.department_name,
        subject_names: data.subject_names,
        email: data.email,
        password: "",
      });
    } catch (error) {
      if (error.response?.status === 404) {
        setNotFound(true);
      } else {
        setErrorMessage(getErrorMessage(error, "Unable to search for teacher."));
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
    if (
      !form.name.trim() ||
      !form.department_name ||
      form.subject_names.length === 0 ||
      !form.email.trim()
    ) {
      setErrorMessage("Complete all fields and select at least one subject.");
      return;
    }

    setIsUpdating(true);
    setErrorMessage("");
    setSuccessMessage("");

    const updateData = {
      role: "TEACHER",
      teacher_id: teacher.teacher_id,
      name: form.name.trim(),
      department_name: form.department_name,
      subject_names: form.subject_names,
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
      setSuccessMessage(data.message || "Teacher updated successfully.");
      setEmailSearch(form.email);
      setForm((currentForm) => ({ ...currentForm, password: "" }));
    } catch (error) {
      setErrorMessage(getErrorMessage(error, "Unable to update teacher."));
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h2 className="mb-3">Update Teacher</h2>
      <div className="d-flex align-items-start gap-2 mb-3">
        <TextField
          id="teacher-search-email"
          label="Teacher Email"
          type="email"
          variant="outlined"
          value={emailSearch}
          onChange={(event) => setEmailSearch(event.target.value)}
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
          Teacher with email {emailSearch.trim()} is not present.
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

      {teacher && (
        <>
          <div className="mb-3">
            <TextField
              id="teacher-name"
              name="name"
              label="Teacher Name"
              variant="outlined"
              value={form.name}
              onChange={handleFormChange}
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
                name="department_name"
                value={form.department_name}
                label="Teacher Department"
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
              <InputLabel id="teacher-subjects-label">
                Teacher Subjects
              </InputLabel>
              <Select
                labelId="teacher-subjects-label"
                id="teacher-subjects"
                multiple
                value={form.subject_names}
                onChange={handleSubjectChange}
                input={<OutlinedInput label="Teacher Subjects" />}
                MenuProps={MenuProps}
              >
                {subjects.map((subject) => (
                  <MenuItem
                    key={subject.id}
                    value={subject.name}
                    style={{
                      fontWeight: form.subject_names.includes(subject.name)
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
              name="email"
              label="Teacher Email"
              type="email"
              variant="outlined"
              value={form.email}
              onChange={handleFormChange}
            />
          </div>
          <div className="mb-4">
            <TextField
              id="teacher-password"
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
              {isUpdating ? "Updating..." : "Update Teacher"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
