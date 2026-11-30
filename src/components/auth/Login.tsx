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

import { login, AuthError } from "../../services/authService";
import type { LoginRequest } from "../../services/authService";

interface LoginProps {
    onLoginSuccess: (username: string) => void;
    onNavigateToRegister: () => void;
}

const Login: React.FC<LoginProps> = ({
    onLoginSuccess,
    onNavigateToRegister
}) => {

    // State management
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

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
            const request: LoginRequest = {
                username: username.trim(),
                password: password
            };

            const response = await login(request);

            if (response.authenticated && response.username) {
                setPassword('');
                onLoginSuccess(response.username);
            } else {
                setError('Login failed');
            }
        }
        catch (err) {
            if (err instanceof AuthError) {
                setError(err.message);
            } else {
                setError('Login failed, please check your credentials');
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

    // Render the login form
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
                        Login
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit}>

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="username"
                            label="Username"
                            name="username"
                            value={username}
                            onChange={handleUsernameChange}
                            disabled={loading}
                            helperText="Enter your username (with the added suffix)"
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
                                : 'Login'}
                        </Button>

                        <Button
                            fullWidth
                            onClick={onNavigateToRegister}
                            disabled={loading}
                        >
                            Don't have an account? Register here.
                        </Button>

                    </Box>
                </Paper>
            </Box>
        </Container>
    );
};

export default Login;