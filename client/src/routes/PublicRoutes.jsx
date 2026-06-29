// import LoginForm from "../components/Forms/LoginForm";
// import RegistrationForm from "../components/Forms/RegisterForm";
// import PublicOnlyRoute from "../components/PublicOnlyRoutes";

import RegistrationForm from "../components/Forms/RegisterForms";


export const publicRoutes = [
  {
    path: "/login",
    element: <LoginForm /> },
  {
    path: "/register",
    element: <RegistrationForm />,
  },
];
