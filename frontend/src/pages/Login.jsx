import NavBar from "../components/NavBar"

import { useState } from "react"
import api from "../api"
import { useNavigate } from "react-router-dom"
import { ACCES_TOKEN, REFRESH_TOKEN } from "../constants"

import { Box, Typography, Stack, TextField, Button } from '@mui/material';

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [isError, setisError] = useState(false)
    const [errorMessage, setErrorMessage] = useState("")

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        setLoading(true);
        setisError(false);
        setErrorMessage("");
        e.preventDefault();
        try {
            const res = await api.post("/api/token/", { email, password })

            localStorage.setItem(ACCES_TOKEN, res.data.access);
            localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
            navigate("/")
        }
        catch (error) {
            const message = error?.response?.data?.detail || error.message || "Login failed"
            setisError(true);
            setErrorMessage(message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <NavBar />

            <Box sx={{
                mt: 10,
                mx: 5,
                textAlign: 'center',
                color: 'var(--primary-color)'
            }}>
                <form onSubmit={handleSubmit}>
                    <Typography sx={{ fontWeight: 'bold !important', typography: { sm: 'h3', xs: 'h5' } }}>Login</Typography>

                    <Stack direction="column" sx={{ mt: 2, alignItems: 'center' }} spacing={2}>
                        <TextField
                            label="email"
                            variant="outlined"
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="E-mail"
                            sx={{ width: { xs: '100%', sm: '50%' } }}
                            required
                            error={isError}
                        />
                        <TextField
                            label="password"
                            variant="outlined"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            sx={{ width: { xs: '100%', sm: '50%' } }}
                            required
                            error={isError}
                        />
                        {errorMessage && (
                            <Typography sx={{ color: 'error.main', typography: { sm: 'body1', xs: 'body2' } }}>
                                {errorMessage}
                            </Typography>
                        )}

                        <Button variant="contained" type="submit" disabled={loading} sx={{
                            backgroundColor: 'var(--primary-color)',
                            borderRadius: '20px',
                            width: { xs: '100%', sm: '50%' }
                        }}>
                            Login
                        </Button>
                        

                        <Typography sx={{ typography: { sm: 'h5', xs: 'body1' } }}>Don't have an account? <a href="/register">Register here</a></Typography>
                    </Stack>

                </form>
            </Box>
        </div>
    )
}
export default Login