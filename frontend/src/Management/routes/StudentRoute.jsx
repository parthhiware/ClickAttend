import React from "react";
import { Routes, Route } from "react-router-dom";
import StudentButton from "../Dashbord/Student/StudentButton";
import AddStudent from "../Dashbord/Student/Addstudent";
import UpdateStudent from "../Dashbord/Student/UpdateStudent";
import DeleteStudent from "../Dashbord/Student/DeleteStudent";

export default function   StudentRoute() {
  return (
    <Routes>
      <Route index element={<StudentButton />} />
      <Route path="add" element={<AddStudent />} />
      <Route path="update" element={<UpdateStudent />} />
      <Route path="delete" element={<DeleteStudent />} />
    </Routes>
  );
}