import { useEffect, useState } from "react";
import { useTheme } from "@mui/material/styles";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";
import Select from "@mui/material/Select";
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

function getStyles(subjectId, selectedSubjectIds, theme) {
  return {
    fontWeight: selectedSubjectIds.includes(subjectId)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

export default function AddDeptSub() {
  const theme = useTheme();
  const [departments, setDepartments] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState("");
  const [selectedSubjectIds, setSelectedSubjectIds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadDepartmentsAndSubjects = async () => {
      try {
        const { data } = await client.get(
          "dashboard/management/map_sub_dept/",
        );
        if (
          !Array.isArray(data.departments) ||
          !Array.isArray(data.subjects)
        ) {
          throw new Error("Invalid department and subject data received.");
        }

        if (isMounted) {
          setDepartments(data.departments);
          setSubjects(data.subjects);
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(error.message || "Unable to load departments and subjects.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadDepartmentsAndSubjects();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubjectChange = (event) => {
    const { value } = event.target;
    setSelectedSubjectIds(
      typeof value === "string" ? value.split(",") : value,
    );
  };

  const handleMapSubjects = async () => {
    if (!selectedDepartmentId) {
      setErrorMessage("Please select a department.");
      return;
    }

    if (selectedSubjectIds.length === 0) {
      setErrorMessage("Please select at least one subject.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await client.post("dashboard/management/map_sub_dept/", {
        [selectedDepartmentId]: selectedSubjectIds,
      });
      setSuccessMessage("Subjects mapped successfully.");
    } catch (error) {
      const responseMessage =
        error.response?.data?.detail || error.response?.data?.message;
      setErrorMessage(
        typeof responseMessage === "string"
          ? responseMessage
          : error.message || "Unable to map subjects.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h3>Map Subject</h3>
      {errorMessage && (
        <Alert severity="error" className="mb-3">
          {errorMessage}
        </Alert>
      )}
      <div className="mb-3">
        <FormControl sx={{ width: 300 }}>
          <InputLabel id="department-label">Department</InputLabel>
          <Select
            labelId="department-label"
            id="department"
            value={selectedDepartmentId}
            label="Department"
            onChange={(event) => setSelectedDepartmentId(event.target.value)}
            disabled={isLoading}
          >
            {departments.map((department) => (
              <MenuItem key={department.id} value={department.id}>
                {department.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <div className="mb-3">
        <FormControl sx={{ width: 300 }}>
          <InputLabel id="subject-label">Subject</InputLabel>
          <Select
            labelId="subject-label"
            id="subject"
            multiple
            value={selectedSubjectIds}
            onChange={handleSubjectChange}
            input={<OutlinedInput label="Subject" />}
            MenuProps={MenuProps}
            disabled={isLoading}
          >
            {subjects.map((subject) => (
              <MenuItem
                key={subject.id}
                value={subject.id}
                style={getStyles(subject.id, selectedSubjectIds, theme)}
              >
                {subject.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <div className="d-flex justify-content-center">
        <Button
          variant="contained"
          onClick={handleMapSubjects}
          disabled={isLoading || isSubmitting}
        >
          {isSubmitting ? "Mapping..." : "Map Subject"}
        </Button>
      </div>
      {successMessage && (
        <Alert severity="success" className="mt-3">
          {successMessage}
        </Alert>
      )}
    </div>
  );
}
