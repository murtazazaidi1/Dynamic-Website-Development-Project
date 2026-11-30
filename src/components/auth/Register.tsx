import React, {useState, SubmitEvent} from "react";
import{Box, Container, Paper, TextField, Button, Typography, Alert, CircularProgress} from "@mui/material";
import{register} from "../../services/authService.ts";
import type { RegisterRequest, AuthError} from "../../services/authService.ts";

//registering component for react
const Register: React.FC = () => {
    //state tracking for all the user input
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [successData, setSuccessData] = useState<{username: string} | null>(null);

    //handlers for the forms when user fills them out
    //CHECK im getting contradicting info online on which to use between React.FormEvent and React.SubmitEvent
    //the former is deprecated since v19.2.10 so if the SubmitEvent doesnt work change it back to FormEvent
    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();//this prevents the page from refreshing on submitting form
        if (!username.trim() || !password.trim()) {
            setError('username and password are required');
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
                setSuccessData({username: response.username});
            }
        }
        catch (err) {
            if (err instanceof AuthError){
                setError(err.message);
            } else {
                setError('Registration failed. Please try again');
            }
        } finally {
            setLoading(false);
        }
    };
    //handles username and password changes when typing
    const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(e.target.value);
        if (error) setError('');
    };
    //note to self, make sure its a period and not comma, spent a good while debugging because of that >:((
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
        if (error) setError('');
    };

    //render for the submit form
    return(
        <Container maxWidth="sm">
            <Box sx={{mt:8, display: 'flex', flexDirection: 'column', alignItems:'center'}}>
                <Paper elevation={3} sx={{p: 4, width: '100%'}}>
                    <Typography component="h1" variant="h5" align="center" gutterBottom>
                        Create Account
                    </Typography>
                    {error && (
                        <Alert severity="error" sx={{mb: 2}}>
                            {error}
                        </Alert>
                    )}
                    {successData && (
                        <Alert severity="success" sx={{mb: 2}}>
                            Account creation successful
                            <br/>
                            Your username is: <strong>{successData.username}</strong>
                        </Alert>
                    )}

                    {!successData && (
                        <Box component="form" onSubmit={handleSubmit}>
                            <TextField margin="normal"
                                       required={true}
                                       fullWidth={true}
                                       id="username"
                                       label="Username"
                                       name="username"
                                       autoFocus={true}
                                       value={username}
                                       onChange={handleUsernameChange}
                                       disabled={loading}
                                       helperText="a random suffix will be added to your username"
                                       />
                            <TextField margin="normal"
                                       required
                                       fullWidth
                                       name="password"
                                       label="Password"
                                       type="password"
                                       id="password"
                                       value={password}
                                       onChange={handlePasswordChange}
                                       disabled={loading}
                                       helperText="Must be between 8 and 72 characters"
                                       />
                            <Button
                                type="submit"
                                fullWidth={true}
                                variant="contained"
                                sx={{mt:3, mb:2}}
                                disabled={loading}>
                                {loading? <CircularProgress size={25}/> : 'Register'}
                            </Button>
                            <Typography variant="body2" align="center">
                                Already have an account? Login here.
                            </Typography>
                        </Box>
                    )}
                </Paper>
            </Box>
        </Container>
    );
};

export default Register;