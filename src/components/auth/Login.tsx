import React, { useState, SubmitEvent } from "react";
import { Box, Container, Paper, TextField, Button, Typography, Alert, CircularProgress } from "@mui/material";
import { login } from "../../services/authService";
import type { LoginRequest, AuthError} from "../../services/authService";

const Login: React.FC = () => {
    //first we gotta do the state management
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [successData, setSuccessData] = useState<{ username: string} | null>(null);

    //then form handleres that are called once the login is clicked
    const handleSubmit = async (e: React.SubmitEvent) => {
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
            if (response.username){
                setSuccessData({username: response.username});
            }
        }
        catch (err){
            if (err instanceof AuthError){
                setError(err.message);
            } else {
                setError('Login failed, please check your credentials')
            }
        } finally {
            setLoading(false);
        }
    };
    //these are to handle username and password change as they're typed
    const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
        if (error) setError('');
    };
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
        if (error) setError('');
    };
    //and finally teh render fro the login part
    return(
        <Container maxWidth="sm">
            <Box sx={{mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <Paper elevation={3} sx={{p: 4, width: '100%'}}>
                    <Typography component="h1" variant="h5" align="center" gutterBottom={true}>
                        Login
                    </Typography>
                    {error && (
                        <Alert severity="error" sx={{mb: 2 }}>
                            {error}
                        </Alert>
                    )}
                    {!successData && (
                      <Box component="form" onSubmit={handleSubmit}>
                          <TextField
                              margin="normal"
                              required={true}
                              fullWidth={true}
                              id="username"
                              label="Username"
                              name="username"
                              value={username}
                              onChange={handleUsernameChange}
                              disabled={loading}
                              helperText="Enter your username (with the added suffix)"/>
                          <TextField
                              margin="normal"
                              required={true}
                              fullWidth={true}
                              name="password"
                              label="Password"
                              type="password"
                              id="password"
                              value={password}
                              onChange={handlePasswordChange}
                              disabled={loading}/>
                          <Button type="submit" fullWidth={true} variant="contained" sx={{mt: 3, mb: 2}} disabled={loading}>
                              {loading ? <CircularProgress size={25}/> : 'Login' }
                          </Button>
                          <Typography variant="body2" align="center">
                              Dont have an account? Register here
                          </Typography>
                      </Box>
                    )}
                </Paper>
            </Box>
        </Container>
    );
};

export default Login;