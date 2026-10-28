
import { Routes, Route } from "react-router";
import HomePage from "./Pages/HomePage";
import SignIn from "./Pages/SignIn";
import Login from "./Pages/Login";
import MainPage from "./Pages/MainPage";
import PublicRoute from "./Middlewares/PublicRoute";
import ProtectedRoute from "./Middlewares/ProtectedRoute";
import Error404Page from "./Pages/Error404Page";

const App = () => {
  return (
    <Routes>
         <Route element={<PublicRoute/>}>
      <Route path="/" element={<HomePage />} />
      <Route path="/signIn" element={<SignIn />} />
      <Route path="/logIn" element={<Login />} />
</Route>

<Route path="*" element={<Error404Page/>} />

         <Route element={<ProtectedRoute/>}>
      <Route path="/mainpage" element={<MainPage/>} />

          
        </Route>

    </Routes>
   
  );
};

export default App;