import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Components
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

// Pages
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import PatientsPage from "./pages/PatientsPage";
import PatientDetailPage from "./pages/PatientDetailPage";
import AdmissionsPage from "./pages/AdmissionsPage";
import DiagnosticsPage from "./pages/DiagnosticsPage";

// Wrapper for protected routes
function PrivateRoute({ children }) {
  const auth = localStorage.getItem("auth");
  return auth ? children : <Navigate to="/login" />;
}

function App() {
  const [patients, setPatients] = useState([]);
  const [diagnostics, setDiagnostics] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedPatients = localStorage.getItem("patients");
    const savedDiagnostics = localStorage.getItem("diagnostics");
    if (savedPatients) setPatients(JSON.parse(savedPatients));
    if (savedDiagnostics) setDiagnostics(JSON.parse(savedDiagnostics));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
    localStorage.setItem("diagnostics", JSON.stringify(diagnostics));
  }, [patients, diagnostics]);

  // CRUD-like handlers
  const addPatient = (patient) => setPatients([...patients, patient]);
  const addDiagnostic = (test) => setDiagnostics([...diagnostics, test]);

  const updateAdmission = (id, ward, doctor, status) => {
    setPatients(
      patients.map((p) =>
        p.id === id ? { ...p, ward, doctor, status } : p
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Private routes wrapped with layout */}
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <div className="flex min-h-screen">
                {/* Sidebar */}
                <Sidebar />
                <div className="flex-1 flex flex-col">
                  {/* Navbar */}
                  <Navbar />

                  {/* Main content */}
                  <main className="flex-1 p-4">
                    <Routes>
                      <Route
                        path="dashboard"
                        element={
                          <DashboardPage
                            patients={patients}
                            diagnostics={diagnostics}
                          />
                        }
                      />
                      <Route
                        path="patients"
                        element={
                          <PatientsPage
                            patients={patients}
                            addPatient={addPatient}
                          />
                        }
                      />
                      <Route
                        path="patients/:id"
                        element={
                          <PatientDetailPage
                            patients={patients}
                            diagnostics={diagnostics}
                          />
                        }
                      />
                      <Route
                        path="/admissions"
  element={
    <PrivateRoute>
      <AdmissionsPage patients={patients} updateAdmission={updateAdmission} />
    </PrivateRoute>
  }
/>
                      <Route
                        path="/diagnostics"
  element={
    <PrivateRoute>
      <DiagnosticsPage diagnostics={diagnostics} addDiagnostic={addDiagnostic} patients={patients} />
    </PrivateRoute>
  }
                    
                      />
                      {/* Default redirect */}
                      <Route path="*" element={<Navigate to="dashboard" />} />
                    </Routes>
                  </main>
                </div>
              </div>
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
