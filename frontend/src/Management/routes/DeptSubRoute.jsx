import React from "react";
import { Routes, Route } from "react-router-dom";
import DeptSubButton from "../Dashbord/Dept-Sub/DeptSubButton";
import AddDepartment from "../Dashbord/Dept-Sub/AddDepartment";
import AddSubject from "../Dashbord/Dept-Sub/AddSubject";
import AddDeptSub from "../Dashbord/Dept-Sub/AddDeptSub";

export default function DeptSubRoute() {
  return (
    <Routes>
      <Route index element={<DeptSubButton />} />
      <Route path ="map" element={<AddDeptSub />} />
      <Route path ="add_dept" element={<AddDepartment />} />
      <Route path ="add_sub" element={<AddSubject />} />
    </Routes>
  );
}