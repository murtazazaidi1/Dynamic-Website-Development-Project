import React, { useState } from "react";
import {
    Box,
    Container,
    Paper,
    TextField,
    Button,
    Typography,
    Alert,
    CircularProgress
} from "@mui/material";

import { register, AuthError } from "../../services/authService";
import type { RegisterRequest } from "../../services/authService";

interface RegisterProps {
    onNavigateToLogin: () => void;
}

// Registering component for React
const Register: React.FC<RegisterProps> = ({ onNavigateToLogin }) => {

    // State tracking for all the user input
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [successData, setSuccessData] = useState<{ username: string } | null>(null);

    // Handler for form submission
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!username.trim() || !password.trim()) {
            setError('Username and password are required');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const request: RegisterRequest = {
                username: username.trim(),
                password: password
            };

            const response = await register(request);

            if (response.username) {
                setSuccessData({ username: response.username });
                setPassword('');
            } else {
                setError('Registration failed: No username received');
            }
        }
        catch (err) {
            if (err instanceof AuthError) {
                setError(err.message);
            } else {
                setError('Registration failed. Please try again');
            }
        } finally {
            setLoading(false);
        }
    };

    // Handles username and password changes when typing
    const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
        if (error) setError('');
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
        if (error) setError('');
    };

    // Render the registration form
    return (
        <Container maxWidth="sm">
            <Box sx={{
                mt: 8,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}>
                <Paper elevation={3} sx={{ p: 4, width: '100%' }}>

                    <Typography
                        component="h1"
                        variant="h5"
                        align="center"
                        gutterBottom
                    >
                        Create Account
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    {successData && (
                        <>
                            <Alert severity="success" sx={{ mb: 2 }}>
                                Account creation successful
                                <br />
                                Your username is: <strong>{successData.username}</strong>
                                <br />
                                Please remember your generated username.
                            </Alert>

                            <Button
                                fullWidth
                                variant="contained"
                                onClick={onNavigateToLogin}
                                sx={{ mt: 2 }}
                            >
                                Proceed to Login
                            </Button>
                        </>
                    )}

                    {!successData && (
                        <Box component="form" onSubmit={handleSubmit}>

                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                id="username"
                                label="Username"
                                name="username"
                                autoFocus
                                value={username}
                                onChange={handleUsernameChange}
                                disabled={loading}
                                helperText="A random suffix will be added to your username"
                            />

                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                name="password"
                                label="Password"
                                type="password"
                                id="password"
                                value={password}
                                onChange={handlePasswordChange}
                                disabled={loading}
                                helperText="Password must be between 8 and 72 bytes"
                            />

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                sx={{ mt: 3, mb: 2 }}
                                disabled={loading}
                            >
                                {loading
                                    ? <CircularProgress size={25} />
                                    : 'Register'}
                            </Button>

                            <Button
                                fullWidth
                                onClick={onNavigateToLogin}
                                disabled={loading}
                            >
                                Already have an account? Login here.
                            </Button>

                        </Box>
                    )}
                </Paper>
            </Box>
        </Container>
    );
};

export default Register;