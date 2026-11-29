import React from "react";
import { Routes, Route } from "react-router-dom";
import TeacherButton from "../Dashbord/Teacher/TeacherButton";
import AddTeacher from "../Dashbord/Teacher/AddTeacher";
import UpdateTeacher from "../Dashbord/Teacher/UpdateTeacher";
import DeleteTeacher from "../Dashbord/Teacher/DeleteTeacher";

export default function TeacherRoute() {
  return (
    <Routes>
      <Route index element={<TeacherButton />} />
      <Route path="add" element={<AddTeacher />} />
      <Route path="update" element={<UpdateTeacher />} />
      <Route path="delete" element={<DeleteTeacher />} />
    </Routes>
  );
}