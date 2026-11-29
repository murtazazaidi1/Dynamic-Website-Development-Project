import React, {useState, FormEvent} from "react";
import{Box, Container, Paper, TextField, Button, Typography, Alert, CircularProgress} from "@mui/material";
import{register, RegisterRequest, AuthError} from "../../services/authService.ts";

//registering component for react
const Register: React.FC = () => {
    //state tracking for all the user input
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [successData, setSuccessData] = useState<{username: string} | null>(null);

    //handlers for the forms when user fills them out
    const handleSubmit = async (e: React.FormEvent) => {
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
                setError('Registration failed. Please try again')
            }
        } finally {
            setLoading(false);
        }
    };
}