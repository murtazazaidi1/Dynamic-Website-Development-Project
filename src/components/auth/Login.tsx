import React, { useState, SubmitEvent } from "react";
import { Box, Container, Paper, TextField, Button, Typography, Alert, CircularProgress } from "@mui/material";
import { login, LoginRequest, AuthError } from "../../services/authService";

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
    }
    //and finally teh render fro the login part

}