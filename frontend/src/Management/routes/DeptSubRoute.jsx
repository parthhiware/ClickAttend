import React from "react";
import { Routes, Route } from "react-router-dom";
import DeptSubButton from "../Dashbord/Dept-Sub/DeptSubButton";
import AddDeptSub from "../Dashbord/Dept-Sub/AddDeptSub";

export default function DeptSubRoute() {
  return (
    <Routes>
      <Route index element={<DeptSubButton />} />
      <Route path ="add" element={<AddDeptSub />} />
    </Routes>
  );
}