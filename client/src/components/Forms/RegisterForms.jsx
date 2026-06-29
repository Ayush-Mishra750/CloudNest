// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import StepProgress from "../../components/StepProgress";
// import CredentialsForm from "../../components/Forms/CredentialsForm";
// import OTPForm from "../../components/Forms/OTPForm";
// import SocialAuthButtons from "../../components/SocialAuthButtons";
// import { googleAuth, register, sendOTP } from "../../Apis/authApi";
// import { useAuth } from "../../Contexts/AuthContext";

export default function RegistrationForm() {
  


  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 py-12 px-4">
      <div className="max-w-lg w-full space-y-8 bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
          <p className="mt-2 text-sm text-gray-600">
            {/* {currentStep === "credentials"
              ? "Enter your details to get started"
              : "Verify your email to complete registration"} */}
          </p>
        </div>

        {/* <StepProgress currentStep={currentStep} /> */}

        <form
          className="space-y-6"
        //   onSubmit={
        //     currentStep === "credentials" ? handleSendOTP : handleFinalSubmit
        //   }
        >
          {/* {currentStep === "credentials" ? (
            <CredentialsForm formData={formData} handleChange={handleChange} />
          ) : (
            <OTPForm
              formData={formData}
              handleChange={handleChange}
              handleBackToCredentials={handleBackToCredentials}
              handleResendOTP={handleResendOTP}
              loading={loading}
            />
          )} */}

          {/* {success && (
            <div className="bg-green-100 text-green-700 px-4 py-3 rounded">
              {success}
            </div>
          )} */}
          {/* {error && (
            <div className="bg-red-100 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )} */}
          <button
            type="submit"
            // disabled={loading}
            // className={`w-full py-3 rounded-lg text-white font-medium ${
            //   loading ? "bg-gray-400" : "bg-indigo-600 hover:bg-indigo-700"
            // }`}
          >
            {/* {loading
              ? currentStep === "credentials"
                ? "Sending..."
                : "Creating Account..."
              : currentStep === "credentials"
              ? "Send Verification Code"
              : "Create Account"} */}
          </button>
        </form>

        {/* {currentStep === "credentials" && (
          <>
            <SocialAuthButtons
              setError={setError}
              githubURL={`${URL}/auth/github`}
            />
          </>
        )} */}

        <div className="-mt-3 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <button
            //   onClick={() => navigate("/login")}
              className="text-blue-600 hover:underline font-medium"
            >
              Sign in here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
