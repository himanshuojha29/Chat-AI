import { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";


const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const LoginSignup = ({ type }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [isLoading, setIsLoading] = useState(false);


    async function onSubmit(e) {
        e.preventDefault();
        setIsLoading(true);

        if (type === "signup") {
            if (formData.password !== formData.confirmPassword) {
                alert("Passwords do not match");
                setIsLoading(false);
                return;
            }

            const payload = {
                username: formData.username,
                fullName: {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                },
                email: formData.email,
                password: formData.password,
            };

            console.log("Signup Payload:", payload);
            const response = await axios.post("http://localhost:3000/api/auth/register", payload,

                {
                    headers: { "Content-Type": "application/json" },
                    withCredentials: true
                }
            );
            console.log(response);


        } else {
            const payload = {
                email: formData.email,
                password: formData.password,
            };

            console.log("Signin Payload:", payload);
            const response = await axios.post(`${BACKEND_URL}/api/auth/login`, payload);
            console.log(response);

        }

        setIsLoading(false);
        navigate("/chat/:id");
    }

    return (
        <div style={{ padding: "0em 4rem" }} className="h-screen w-full flex justify-center flex-col">
            <div className="flex justify-center">
                <div style={{ minHeight: "20em", minWidth: "18em" }}>
                    <div className="px-10 text-center">
                        <div className="text-3xl font-extrabold">
                            {type === "signin" ? "Welcome back" : "Create an account"}
                        </div>
                        <div className="text-gray-500 text-center">
                            {type === "signin"
                                ? "Don't have an account?"
                                : "Already have an account?"}
                            &nbsp;
                            <button
                                disabled={isLoading}
                                className={`pl-2 text-white underline ${isLoading ? "cursor-not-allowed" : "cursor-pointer"
                                    }`}
                                onClick={() => {
                                    navigate(type === "signin" ? "/auth" : "/auth/login");
                                }}
                            >
                                {type === "signin" ? "Sign up" : "Sign in"}
                            </button>
                        </div>
                    </div>

                    {/* ✅ FORM */}
                    <form className="pt-3" onSubmit={onSubmit}>
                        {type === "signup" ? (
                            <>

                                <LabelledInput
                                    label="User Name"
                                    placeholder="John"
                                    onChange={(e) =>
                                        setFormData({ ...formData, username: e.target.value })
                                    }
                                />
                                <LabelledInput
                                    label="First Name"
                                    placeholder="John"
                                    onChange={(e) =>
                                        setFormData({ ...formData, firstName: e.target.value })
                                    }
                                />
                                <LabelledInput
                                    label="Last Name"
                                    placeholder="Doe"
                                    onChange={(e) =>
                                        setFormData({ ...formData, lastName: e.target.value })
                                    }
                                />
                                <LabelledInput
                                    label="Email"
                                    placeholder="john@example.com"
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                />
                                <LabelledInput
                                    label="Password"
                                    type="password"
                                    onChange={(e) =>
                                        setFormData({ ...formData, password: e.target.value })
                                    }
                                />
                                <LabelledInput
                                    label="Confirm Password"
                                    type="password"
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            confirmPassword: e.target.value,
                                        })
                                    }
                                />
                            </>
                        ) : (
                            <>
                                <LabelledInput
                                    label="Email"
                                    placeholder="john@example.com"
                                    onChange={(e) =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                />
                                <LabelledInput
                                    label="Password"
                                    type="password"
                                    onChange={(e) =>
                                        setFormData({ ...formData, password: e.target.value })
                                    }
                                />
                            </>
                        )}

                        <LoadingButton type={type} isLoading={isLoading} />

                    </form>
                </div>
            </div>
        </div>
    );
};

/* ------------------- Reusable Components ------------------- */

const LabelledInput = ({ label, placeholder, onChange, type }) => {
    return (
        <div className="mb-3">
            <label
                style={{ padding: "0.5em 0em" }}
                className="block mb-2 ml-2 text-sm text-white font-semibold"
            >
                {label}
            </label>
            <input
                style={{ padding: "0.5em" }}
                onChange={onChange}
                type={type || "text"}
                className="bg-blue-50 text-black border border-gray-300 text-sm rounded-sm focus:ring-blue-500 focus:border-blue-500 block w-full px-8"
                placeholder={placeholder}
                required
            />
        </div>
    );
};

const LoadingButton = ({ isLoading, type }) => {
    return (
        <button
            style={{ padding: "0.5em", marginTop: "0.5em" }}
            type="submit" // ✅ now submits form
            className="mt-3 relative w-full cursor-pointer text-white bg-gray-800 hover:bg-gray-900 focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 flex items-center justify-center"
        >
            {isLoading ? (
                <svg
                    className="w-4 h-4 animate-spin mr-2 text-gray-200 fill-white"
                    viewBox="0 0 100 101"
                    fill="none"
                >
                    <path d="M100 50.5908C100 78.2051..." fill="currentColor" />
                </svg>
            ) : null}
            {type === "signup" ? "Sign up" : "Sign in"}
        </button>
    );
};
