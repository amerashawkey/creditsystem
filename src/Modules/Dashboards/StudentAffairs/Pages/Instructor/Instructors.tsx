import { useEffect, useState, useMemo } from "react";
import SharedTable from "../../../../Shared/components/SharedTable/SharedTable";
import { FilterBar } from "../../../../Shared/components/FilterBar/FilterBar";
import {
  getInstructors,
  
} from "../../../../../API/SyudentAffairsData/Instructor";
<<<<<<< HEAD
import { Box, useMediaQuery, useTheme } from "@mui/material";
=======
import { Box, CircularProgress, Typography, useMediaQuery, useTheme } from "@mui/material";
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
import {  type Column,type IInstructor } from "../../../../Shared/Interfaces";

const Instructors = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
<<<<<<< HEAD

=======
const [isLoading, setIsLoading] = useState(false);
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
  const [allInstructors, setAllInstructors] = useState<IInstructor[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
 




<<<<<<< HEAD
  const loadDataFromApi = async () => {
    try {
      const data = await getInstructors();
      setTimeout(() => {
        setAllInstructors(data);
      }, 0);
    } catch (error) {
      console.error("Failed to load students:", error);
=======
 const loadDataFromApi = async () => {
    setIsLoading(true); 
    try {
      const data = await getInstructors();
      setAllInstructors(data);
    } catch (error) {
      console.error("Failed to load instructors:", error); 
    } finally {
      setIsLoading(false); 
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
    }
  };

  useEffect(() => {
    loadDataFromApi();
  }, []);

  

  
  

  const filteredData = useMemo(() => {
    return allInstructors.filter((Instructor) =>
<<<<<<< HEAD
      Instructor.name.toLowerCase().includes(searchTerm.toLowerCase()),
=======
      Instructor.nameEn.toLowerCase().includes(searchTerm.toLowerCase()),
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
    );
  }, [allInstructors, searchTerm]);



const InstructorColumns: Column<IInstructor>[] = [
  { id: "instructorID", label: "ID" },
<<<<<<< HEAD
  { id: "name", label: "Name" },
=======
  { id: "nameEn", label: "Name" },
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
  { id: "email", label: "Email" },
  { id: "totalCourses", label: "Total Courses" },
];

  return (
    <div style={{ padding: isMobile ? "10px" : "20px" }}>
      <h2 style={{ marginBottom: "20px", color: "var(--primary)" }}>
        Instructors Management
      </h2>

      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: isMobile ? "stretch" : "start",
          gap: 2,
          mb: 3,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <FilterBar
            onSearch={(value: string) => setSearchTerm(value)}
          />
        </Box>
      </Box>
<<<<<<< HEAD
=======
      {isLoading ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            py: 10,
            gap: 2
          }}
        >
          <CircularProgress size={50} />
          <Typography variant="h6" sx={{ color: "var(--primary)" }}>
            Loading Instructors...
          </Typography>
        </Box>
      ) : filteredData.length > 0 ? (
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9

      <SharedTable
        columns={InstructorColumns}
        data={filteredData}
        idField="instructorID"
        detailsPath="/student-affairs/instructors/details"
        isAdmin={false}
      />

      
<<<<<<< HEAD
      
    </div>
=======
      ): (
        <Box
          sx={{
            textAlign: "center",
            py: 10,
            border: "1px dashed #ccc",
            borderRadius: "8px",
            backgroundColor: "#f9f9f9"
          }}
        >
          <Typography variant="h6" color="var(--primary)">
            {searchTerm ? `No instructors found matching "${searchTerm}"` : "No instructors available."}
          </Typography>
        </Box>
      )}
    </div>


>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
  );
};

export default Instructors;
