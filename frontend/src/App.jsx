import react from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Home from "./pages/Home"
import AboutUs from "./pages/AboutUs"
import Membership from "./pages/Membership"
import Committee from "./pages/Committee"
import Events from "./pages/Events"
import PartnershipSponsorship from "./pages/PartnershipSponsorship"
import ContactUs from "./pages/ContactUs"
import NotFound from "./pages/NotFound"
import ProtectedRoute from "./components/ProtectedRoute"

import "./App.css"
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    allVariants: {
      fontFamily: '"IBM Plex Sans", "Sarabun", sans-serif',
    },
  },
});

function Logout() {
  localStorage.clear()
  return <Navigate to="/login" />
}

function RegisterAndLogout() {
  localStorage.clear()
  return <Register />
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/committee" element={<Committee />} />
          <Route path="/events" element={<Events />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/partnership-sponsorship" element={<PartnershipSponsorship />} />
          <Route path="/contactus" element={<ContactUs />} />

          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/register" element={<RegisterAndLogout />} />
          <Route path="*" element={<NotFound />}></Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
export default App