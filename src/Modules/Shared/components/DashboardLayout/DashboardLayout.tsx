<<<<<<< HEAD
import { useState } from "react";
=======
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
import {
  Box,
  Drawer,
  Stack,
  useTheme,
  useMediaQuery,
  Toolbar,
  IconButton,
} from "@mui/material";
<<<<<<< HEAD
=======
import React, { useState } from "react";
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
import CloseIcon from "@mui/icons-material/Close";
import Navebar from "../Navebar/Navebar";

interface DashboardLayoutProps {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}
<<<<<<< HEAD
const DashboardLayout = ({ sidebar, children }:DashboardLayoutProps) => {
  
=======

const DashboardLayout = ({ sidebar, children }: DashboardLayoutProps) => {
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
  const [openSidebar, setOpenSidebar] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const toggleSidebar = () => {
    setOpenSidebar(!openSidebar);
  };

  return (
<<<<<<< HEAD
    <Box>

=======
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
      {/* Navbar */}
      <Navebar toggleSidebar={toggleSidebar} />
      <Toolbar />
      {isMobile ? (
<<<<<<< HEAD
        <>
=======
        
        <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
          <Drawer
            anchor="left"
            open={openSidebar}
            onClose={() => setOpenSidebar(false)}
<<<<<<< HEAD
          >
            <Box sx={{ width: 250, p: 2 }}>
              <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                <IconButton onClick={() => setOpenSidebar(false)}>
=======
            PaperProps={{
              sx: {
                backgroundColor: "#eff2fe", 
                width: 250,
                overflow: "hidden",
                border: "none",
              },
            }}
          >
            <Box sx={{ width: 250, height: "100%", p: 0 }}>
              <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                <IconButton
                  onClick={() => setOpenSidebar(false)}
                  sx={{ height: "100%" }}
                >
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
                  <CloseIcon />
                </IconButton>
              </Box>

<<<<<<< HEAD
              {sidebar}
            </Box>
          </Drawer>

          <Box sx={{ p: 2 }}>
            {children}
          </Box>
        </>
      ) : (
        <Stack direction="row">
          <Box sx={{ width: 250, p: 2 }}>
            {sidebar}
          </Box>

          <Box sx={{ flexGrow: 1, p: 2 }}>
            {children}
          </Box>

=======
              <Box onClick={() => setOpenSidebar(false)}>{sidebar}</Box>
            </Box>
          </Drawer>

          <Box sx={{ p: 2 }}>{children}</Box>
        </Box>
      ) : (
        <Stack direction="row" sx={{ flexGrow: 1, overflow: "hidden" }}>
          <Box 
            sx={{ 
              height: "100%", 
              backgroundColor: "#eff2fe", 
              borderRight: "2px solid #eceef1",
              overflow: "hidden", 
              flexShrink: 0 
            }}
          >{sidebar}</Box>

          <Box 
            component="main" 
            sx={{ 
              flexGrow: 1, 
              overflowY: "auto", 
              backgroundColor: "#f8f9fa", 
              height: "100%" 
            }}
          >{children}</Box>
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
        </Stack>
      )}
    </Box>
  );
};

<<<<<<< HEAD
export default DashboardLayout;
=======
export default DashboardLayout;
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
