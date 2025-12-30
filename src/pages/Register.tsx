// FILE: src/pages/Register.tsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

interface FormErrors {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
}

const Register: React.FC = () => {
    const { register, isLoading, error, validationErrors, isAuthenticated, clearError } = useAuthStore();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [localErrors, setLocalErrors] = useState<FormErrors>({});

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            navigate("/", { replace: true });
        }
    }, [isAuthenticated, navigate]);

    // Clear API errors when inputs change
    useEffect(() => {
        if (error || Object.keys(validationErrors).length > 0) {
            clearError();
        }
    }, [name, email, password, confirmPassword]);

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!name.trim()) {
            newErrors.name = "What should we call you?";
        }

        if (!email.trim()) {
            newErrors.email = "We need your email to keep your moments safe";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "This doesn't look like an email";
        }

        if (!password) {
            newErrors.password = "Pick a password to protect your journal";
        } else if (password.length < 6) {
            newErrors.password = "Use at least 6 characters";
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = "Passwords don't match";
        }

        setLocalErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        const success = await register(name.trim(), email.trim(), password);
        if (success) {
            navigate("/", { replace: true });
        }
    };

    const getFieldError = (field: keyof FormErrors): string | undefined => {
        // Prioritize local validation errors, then API errors
        return localErrors[field] || validationErrors[field]?.[0];
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-paper via-white to-peach/20 flex flex-col">
            {/* Decorative background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-gradient-to-br from-purple-200/40 to-pink-200/30 blur-3xl" />
                <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-gradient-to-tr from-yellow-200/30 to-orange-200/20 blur-3xl" />
                <div className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full bg-gradient-to-bl from-blue-200/20 to-green-200/10 blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative flex-1 flex flex-col items-center justify-center px-6 py-12">
                {/* Logo/Brand */}
                <div className="text-center mb-8 animate-fade-in">
                    <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center shadow-lg">
                        <span className="text-2xl">🌱</span>
                    </div>
                    <h1 className="font-serif-display text-2xl text-primary">Create your space</h1>
                    <p className="text-secondary text-sm mt-1">A private place for your reflections</p>
                </div>

                {/* Error message */}
                {error && !getFieldError('email') && !getFieldError('password') && (
                    <div className="w-full max-w-sm mb-4 p-3 rounded-xl bg-orange-50 border border-orange-200 animate-fade-in">
                        <p className="text-sm text-orange-700">{error}</p>
                    </div>
                )}

                {/* Register form */}
                <form onSubmit={handleSubmit} className="w-full max-w-sm animate-fade-in" style={{ animationDelay: "0.1s" }}>
                    <div className="space-y-4">
                        {/* Name */}
                        <div>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => { setName(e.target.value); setLocalErrors(prev => ({ ...prev, name: undefined })); }}
                                placeholder="Your name"
                                className={`w-full px-4 py-3 rounded-xl bg-white/80 border ${getFieldError('name') ? 'border-orange-300' : 'border-primary/10'} text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
                                disabled={isLoading}
                            />
                            {getFieldError('name') && <p className="text-sm text-orange-600/80 mt-1.5 ml-1">{getFieldError('name')}</p>}
                        </div>

                        {/* Email */}
                        <div>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); setLocalErrors(prev => ({ ...prev, email: undefined })); }}
                                placeholder="Email address"
                                className={`w-full px-4 py-3 rounded-xl bg-white/80 border ${getFieldError('email') ? 'border-orange-300' : 'border-primary/10'} text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
                                disabled={isLoading}
                            />
                            {getFieldError('email') && <p className="text-sm text-orange-600/80 mt-1.5 ml-1">{getFieldError('email')}</p>}
                        </div>

                        {/* Password */}
                        <div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => { setPassword(e.target.value); setLocalErrors(prev => ({ ...prev, password: undefined })); }}
                                placeholder="Password"
                                className={`w-full px-4 py-3 rounded-xl bg-white/80 border ${getFieldError('password') ? 'border-orange-300' : 'border-primary/10'} text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
                                disabled={isLoading}
                            />
                            {getFieldError('password') && <p className="text-sm text-orange-600/80 mt-1.5 ml-1">{getFieldError('password')}</p>}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => { setConfirmPassword(e.target.value); setLocalErrors(prev => ({ ...prev, confirmPassword: undefined })); }}
                                placeholder="Confirm password"
                                className={`w-full px-4 py-3 rounded-xl bg-white/80 border ${getFieldError('confirmPassword') ? 'border-orange-300' : 'border-primary/10'} text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
                                disabled={isLoading}
                            />
                            {getFieldError('confirmPassword') && <p className="text-sm text-orange-600/80 mt-1.5 ml-1">{getFieldError('confirmPassword')}</p>}
                        </div>
                    </div>

                    {/* Submit button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full mt-6 py-3 rounded-xl bg-ink text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-all"
                    >
                        {isLoading ? "Creating your space..." : "Get started"}
                    </button>
                </form>

                {/* Sign in link */}
                <p className="mt-8 text-sm text-secondary animate-fade-in" style={{ animationDelay: "0.2s" }}>
                    Already have an account?{" "}
                    <Link to="/login" className="text-primary font-medium hover:opacity-80 transition-opacity">
                        Sign in
                    </Link>
                </p>

                {/* Footer */}
                <p className="mt-8 text-xs text-muted text-center max-w-xs animate-fade-in" style={{ animationDelay: "0.3s" }}>
                    Your journal is private and only visible to you. 🔒
                </p>
            </div>
        </div>
    );
};

export default Register;
