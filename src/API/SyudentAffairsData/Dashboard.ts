

import {type IDashboardStats, type IRecentStudentResponse } from "../../Modules/Shared/Interfaces";
<<<<<<< HEAD
=======
import axiosInstance from "../AxiosInstance";
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
// import axiosInstance from "../AxiosInstance";

export const getDashboardStats = async ():Promise<IDashboardStats> => {

<<<<<<< HEAD
  return {
    students: 50,
    professors: 11,
    courses: 30,
  };
  // const res = await axiosInstance.get("/dashboard-stats");
  // return res.data;
=======

  const res = await axiosInstance.get("student-affairs/dashboard-stats");
  return res.data;
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
};
export const getResentStudent = async ():Promise<IRecentStudentResponse> => {

  return {
  recentStudentsData : [
    { studentID: 1, nameEn: "Ramy", email: "ramygmail.com", year: "1", semester: "Semester 1" },
    { studentID: 2, nameEn: "Alaa", email: "Alaagmail.com", year: "1", semester: "Semester 1" },
    { studentID: 3, nameEn: "Ragia Farid", email: "Ragia@gmail.com", year: "1", semester: "Semester 1" }, 
  ],
  };
  // const res = await axiosInstance.get("/dashboard-recent-students");
  // return res.data;
};

