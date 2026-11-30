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

}