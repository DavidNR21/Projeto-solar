import { BrowserRouter, Routes, Route } from "react-router-dom"
import RegistrePage from "../pages/Registre/Registre"
import LoginPage from "../pages/Login/Login"
import VerifyOtpScreen from "../pages/Otp/VerifyOtp"
import FormUser from "../pages/FormUser/FormUser"
import ResetPassword from "../pages/ResetPassword/ResetPassword"
import HomePage from "../pages/Home/Home"
import TestesScreen from "../pages/Testes/Testes"



function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element = { <HomePage /> } />
                <Route path="/sign-up" element = { <RegistrePage /> } />
                <Route path="/auth/verifyOtp" element = { <VerifyOtpScreen /> } />
                <Route path="/auth/FormUser" element = { <FormUser /> } />
                <Route path="/sign-in" element = { <LoginPage /> } />
                <Route path="/resetPassword" element = { <ResetPassword /> } />
                <Route path="/teste" element = { <TestesScreen /> } />
            </Routes>
        </BrowserRouter>
    )
}



export default AppRoutes


