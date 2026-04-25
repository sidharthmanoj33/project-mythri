import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import img1 from "../assets/loginmp.png";
import { Link, useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { loginAPI, registerAPI } from "../Components/services/allApi";
import { toast, ToastContainer } from "react-toastify";

function Auth({ insideRegister }) {
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    phone: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  // Handle form input changes
  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  // Handle Register
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);  // 10-digit phone number
  
  const handleRegister = async (e) => {
    e.preventDefault();
    const { firstName, lastName, address, phone, email, password } = userData;
  
    if (!isValidEmail(email)) {
      toast.error("Invalid email format!");
      return;
    }
  
    if (!isValidPhone(phone)) {
      toast.error("Invalid phone number! Must be 10 digits.");
      return;
    }
  
    if (firstName && lastName && address && phone && email && password) {
      try {
        const result = await registerAPI(userData);
        if (result?.status === 201) {
          toast.success("Registration successful! Redirecting...");
          setTimeout(() => navigate("/login"), 2000);
          setUserData({ firstName: "", lastName: "", address: "", phone: "", email: "", password: "" });
        } else {
          toast.error(result?.response?.data?.message || "Registration failed");
        }
      } catch (err) {
        toast.error(err.response?.data?.message || "Registration failed. Try again.");
      }
    } else {
      toast.warning("Please fill all the fields.");
    }
  };
  
  
  

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await loginAPI(userData);
      console.log("Login API Response:", response.data);
  
      if (response?.status === 200) {
        const { token, isAdmin, ...userDetails } = response.data;
  
        // ✅ Store full user details from API response
        sessionStorage.setItem("user", JSON.stringify(userDetails));
        sessionStorage.setItem("isAdmin", JSON.stringify(isAdmin));
        sessionStorage.setItem("token", token);
  
        toast.success("Login successful! Redirecting...");
        console.log("Extracted Data -> Token:", token, "isAdmin:", isAdmin);
  
        // ✅ Redirect admin users to admin dashboard
        setTimeout(() => {
          if (isAdmin) {
            navigate("/admindash"); // Admin Dashboard
          } else {
            navigate("/dashboard"); // Regular User Dashboard
          }
        }, 1500);
      }
    } catch (error) {
      console.error("Login failed:", error);
      toast.error("Invalid credentials!");
    }
  };
  

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <div className="d-flex justify-content-center align-items-center vh-100 bg-primary">
        <div className="container auth-container p-5 text-center">
          <Row className="align-items-center">
            {/* Left Side Image */}
            <Col lg={6} className="d-none d-lg-block">
              <img src={img1} alt="Auth Illustration" className="img-fluid auth-image" />
            </Col>

            {/* Right Side Form */}
            <Col lg={6}>
              <div className="d-flex align-items-center justify-content-center flex-column">
                <h2 className="mb-4 fw-bold text-light">
                  {insideRegister ? "Create an Account" : "Welcome Back!"}
                </h2>

                <Form onSubmit={insideRegister ? handleRegister : handleLogin} className="w-75">
                  {insideRegister && (
                    <>
                      {["firstName", "lastName", "address", "phone"].map((field, index) => (
                        <FloatingLabel
                          key={index}
                          controlId={`floating${field}`}
                          label={field.replace(/^\w/, (c) => c.toUpperCase())}
                          className="mb-3"
                        >
                          <Form.Control
                            name={field}
                            value={userData[field]}
                            onChange={handleChange}
                            type="text"
                            placeholder={field}
                          />
                        </FloatingLabel>
                      ))}
                    </>
                  )}

                  <FloatingLabel controlId="floatingEmail" label="Email address" className="mb-3">
                    <Form.Control
                      name="email"
                      value={userData.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="name@example.com"
                    />
                  </FloatingLabel>

                  <FloatingLabel controlId="floatingPassword" label="Password">
                    <Form.Control
                      name="password"
                      value={userData.password}
                      onChange={handleChange}
                      type="password"
                      placeholder="Password"
                    />
                  </FloatingLabel>

                  <div className="mt-4">
                    <Button type="submit" className="w-100 auth-button" variant="warning">
                      {insideRegister ? "Sign Up" : "Sign In"}
                    </Button>
                  </div>
                </Form>

                <p className="mt-3 text-light">
                  {insideRegister ? "Already have an account? " : "Don't have an account yet? "}
                  <Link to={insideRegister ? "/login" : "/register"} className="auth-link">
                    {insideRegister ? "Login" : "Register"}
                  </Link>
                </p>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </>
  );
}

export default Auth;
