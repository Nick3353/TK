import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Step1Identity from "./pages/nurse/onboarding/Step1Identity";
import Step2Verification from "./pages/nurse/onboarding/Step2Verification";
import Step3Qualification from "./pages/nurse/onboarding/Step3Qualification";
import Step4Experience from "./pages/nurse/onboarding/Step4Experience";
import Step5Skills from "./pages/nurse/onboarding/Step5Skills";
import Step6Location from "./pages/nurse/onboarding/Step6Location";
import Step7Availability from "./pages/nurse/onboarding/Step7Availability";
import Step8Pricing from "./pages/nurse/onboarding/Step8Pricing";
import Step9Bio from "./pages/nurse/onboarding/Step9Bio";

import ClientDashboard from "./pages/client/ClientDashboard";
import NurseDashboard from "./pages/nurse/NurseDashboard";
 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/nurse/onboarding/identity" element={<Step1Identity />} />
        <Route path="/nurse/onboarding/verification" element={<Step2Verification />} />
        <Route path="/nurse/onboarding/qualifications" element={<Step3Qualification />} />
        <Route path="/nurse/onboarding/experience" element={<Step4Experience />} />
        <Route path="/nurse/onboarding/skills" element={<Step5Skills />} />
        <Route path="/nurse/onboarding/location" element={<Step6Location/>} />
        <Route path="/nurse/onboarding/availability" element={<Step7Availability />} />
        <Route path="/nurse/onboarding/pricing" element={<Step8Pricing />} />
        <Route path="/nurse/onboarding/bio" element={<Step9Bio />} />

        
 
        <Route path="/client/dashboard" element={<ClientDashboard />} />
        <Route path="/nurse/dashboard" element={<NurseDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;