import React, { useState } from "react";
import axios from "axios";
import {
    Container,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    InputGroup,
    InputGroupText,
    Card,
    CardBody
} from "reactstrap";
import { ToastContainer, toast } from "react-toastify";
import "./Signup.css";
import { useNavigate } from "react-router-dom";

export default function Signup() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    // 👇 new state for toggle
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.password) {
            toast.error("Please fill all fields");
            return;
        }

        try {
            const res = await axios.post(
                "http://localhost:8000/api/v1/user/register",
                {
                    name: form.name,
                    email: form.email,
                    password: form.password
                }
            );

            toast.success(res.data.message);

        } catch (err) {
            toast.error(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="signup-wrapper d-flex align-items-center justify-content-center">
            <Container style={{ maxWidth: "700px" }}>

                <Card className="signup-card shadow-lg border-0">
                    <CardBody className="p-4 p-md-5">

                        <h4 className="text-black mb-4">Create Account</h4>
                        <h6 className="text-secondary mb-4">Join us and indulge in the sweetest treats!</h6>

                        <Form onSubmit={handleSubmit}>

                            {/* Name */}
                            <FormGroup>
                                <Label className="text-secondary">Full Name</Label>
                                <InputGroup>
                                    <InputGroupText className="bg-light border-0">
                                        <i className="bi bi-person"></i>
                                    </InputGroupText>
                                    <Input
                                        type="text"
                                        name="name"
                                        placeholder="Full name"
                                        value={form.name}
                                        onChange={handleChange}
                                        className="bg-light border-0"
                                    />
                                </InputGroup>
                            </FormGroup>

                            {/* Email */}
                            <FormGroup>
                                <Label className="text-secondary">Email Address</Label>
                                <InputGroup>
                                    <InputGroupText className="bg-light border-0">
                                        <i className="bi bi-envelope"></i>
                                    </InputGroupText>
                                    <Input
                                        type="email"
                                        name="email"
                                        placeholder="example@gmail.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        className="bg-light border-0"
                                    />
                                </InputGroup>
                            </FormGroup>

                            {/* Password with toggle */}
                            <FormGroup>
                                <Label className="text-secondary">Enter your password</Label>

                                <InputGroup>

                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={form.password}
                                        onChange={handleChange}
                                        className="bg-light border-0"
                                    />

                                    <InputGroupText
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                    </InputGroupText>

                                </InputGroup>
                            </FormGroup>


                            <Button className="signup-btn w-100 mt-3">
                                Sign up
                            </Button>

                            <p className="text-secondary mt-3 small">
                                By registering you with our{" "}
                                <span className="text-purple">Terms and Conditions</span>
                            </p>

                            <p className="text-secondary small">
                                Already have an account?{" "}
                                <span className="text-purple" onClick={() => navigate('/login')}>Log In</span>
                            </p>

                        </Form>

                    </CardBody>
                </Card>

                {/* 👇 Toast container */}
                <ToastContainer position="top-right" autoClose={3000} />

            </Container>
        </div>
    );
}
