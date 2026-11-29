import React, {useState} from "react";
import{Box, Container, Paper, Textfield, Button, Typography, Alert, CircularProgress} from "@mui/material";
import{register, RegisterRequest, AuthError} from "../../services/authService.ts";

//registering component for react
const Register: React.FC = () => {
    //state tracking for all the user input
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<sring>('');
    const [successData, setSuccessData] = useState<{username: string} | null>(null);

    //handlers for the forms when user fills them out

}