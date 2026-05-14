import { useState } from "react"
import api from "../api"
import { useNavigate } from "react-router-dom"
import { ACCES_TOKEN, REFRESH_TOKEN } from "../constants"

import {Controller} from 'react-hook-form';

import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import MyTextField from "../components/MyTextField"

function LoginForm({ route }) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        try {
            const res = await api.post(route, { email, password })

            localStorage.setItem(ACCES_TOKEN, res.data.access);
            localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
            console.log(ACCES_TOKEN)
            navigate("/")
        }
        catch (error) {
            alert(error)
        } finally {
            setLoading(false)
        }
    }
    return <div>
        <FormControl onSubmit={handleSubmit} className="form-container" sx={{width: {xs: '80%', sm:'50%'} }}>
            <Typography sx={{
                typography: { xs: 'h3', sm: 'h2' },
                fontWeight: 'bold !important',
                color: 'var(--primary-color)',
                mb: 2
            }}>
                Log in
            </Typography>

            <Stack direction="column" spacing={1}>
                <TextField
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-mail"
                    label="E-mail"
                    required
                />

                <TextField
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    label="Password"
                    required
                />
                <Button type="submit" variant="contained" sx={{
                    backgroundColor:'var(--primary-color)',
                    color: 'white',
                    borderRadius: '15px'
                    }}>Log in</Button>
            </Stack>
        </FormControl>
    </div>

}
export default LoginForm
