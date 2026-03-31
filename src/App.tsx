// App.tsx
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./auth/ProtectedRoutes";
import Login from "./login/Login";
import PetScreen from "./pets/PetScreen";
import ErrorPage from "./error/ErrorPage";
import PageForm from "./adoption_form/PageForm";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/pets"
        element={
          <ProtectedRoute>
            <PetScreen />
          </ProtectedRoute>
        }
      />
      <Route
        path="/adoption-form/:token"
        element={<PageForm errorComponent={<ErrorPage />}></PageForm>}
      />
    </Routes>
  );
};

export default App;
