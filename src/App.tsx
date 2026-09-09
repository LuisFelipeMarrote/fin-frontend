// App.tsx
import { Routes, Route } from "react-router-dom";
import { ProtectedRoute } from "./auth/ProtectedRoutes";
import Login from "./login/Login";
import PetScreen from "./pets/PetScreen";
import ErrorFormPage from "./error/ErrorFormPage";
import PageForm from "./adoption_form/PageForm";
import FormScreen from "./forms/FormScreen";
import ProtectedLayout from "./layout/ProtectedLayout";
import PublicLayout from "./layout/PublicLayout";

const App = () => {
  return (
      <Routes>
        <Route
          element={
            <ProtectedRoute>
              <ProtectedLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/pets" element={<PetScreen />} />
          <Route path="/form-responses" element={<FormScreen />} />
        </Route>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/adoption-form/:token"
            element={<PageForm errorComponent={<ErrorFormPage />}></PageForm>}
          />
        </Route>
      </Routes>
  );
};

export default App;
