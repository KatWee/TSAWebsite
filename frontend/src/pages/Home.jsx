import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';

import Logo from "../assets/WhiteVertical.png";
import Event from '../assets/career.webp';


import NavBar from "../components/NavBar"
import SocialButton from '../components/SocialButton';

import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PlaceIcon from '@mui/icons-material/Place';
import Button from '@mui/material/Button';

function Home() {
    return <div>
        <NavBar />
        <Box sx={{
            backgroundColor: 'var(--primary-color)',
            color: 'white',
            textAlign: 'center',
            padding: '5em',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
        }}>
            <Box
                component="img"
                sx={{
                    width: { xs: "300px", sm: "60%", md: "60%" },
                    height: "auto",
                }}
                alt="TSA NSW"
                src={Logo}
            />
            <Typography variant="h5" sx={{ fontStyle: 'light', mt: 5 }}>Powered by Thai Students,</Typography>
            <Typography variant="h4" sx={{ fontStyle: 'italic', fontWeight: 'bold' }}>Driven by You</Typography>
        </Box>

        <Box sx={{
            textAlign: 'center',
            mt: 3,
        }}>
            <Typography sx={{ 
                color: 'var(--primary-color)', 
                fontWeight: 'bold !important',
                typography: { sm: 'h3', xs: 'h5' }
            }}>Our Social Media Links</Typography>
            <Stack direction="row" spacing={2} sx={{
                mt: 2, justifyContent: 'center'
            }}>
                <SocialButton name="Facebook" link="https://www.facebook.com/ThaiStudentsAssociationNSW/" />
                <SocialButton name="Instagram" link="https://www.instagram.com/tsa_nsw/" />
                <SocialButton name="LinkedIn" link="https://www.linkedin.com/company/thai-students-nsw" />
            </Stack>
        </Box>

        <Divider variant="middle" sx={{ my: 3, mx: 20, borderWidth: '1px' }} />

        <Box sx={{
            textAlign: 'center',
            mt: 3,
        }}>
            <Typography variant="h3" sx={{ 
                color: 'var(--primary-color)', 
                fontWeight: 'bold !important',
                typography: { sm: 'h3', xs: 'h5' }
            }}>Our Upcoming Event</Typography>

            <Box sx={{ flexGrow: 1, my: 3, }}>
                <Grid container spacing={4} >
                    <Grid size={{ xs: 12, lg: 7 }} sx={{ justifyContent: { xs: 'center', lg: 'right' }, display: 'flex' }}>
                        <Box
                            component="img"
                            sx={{
                                width: { xs: "300px", sm: "60%", md: "60%" },
                                height: "auto",
                                borderRadius: '30px',
                                border: '1px solid var(--primary-color)',
                                borderWidth: '2px',
                            }}
                            alt="TSA NSW"
                            src={Event}
                        />
                    </Grid>
                    <Grid size={{xs:12, lg:5}} sx={{ justifyContent: { xs: 'center', lg: 'left' }, display: 'flex', textAlign: 'left' }}>
                        <Stack spacing={2} sx={{mx: 3}}>
                            <Typography sx={{ color: 'var(--primary-color)', fontWeight: 'bold !important', typography: { sm: 'h4', xs: 'h5' } }}>TSA NSW Career Day</Typography>
                            <Stack direction="row" spacing={1} sx={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}
                                divider={<Divider orientation="vertical" flexItem />}
                            >
                                <AccessTimeIcon fontSize="large" />
                                <Stack>
                                    <Typography sx={{typography: { sm: 'h4', xs: 'h5' }}}>May 19, 2026</Typography>
                                    <Typography sx={{typography: { sm: 'h4', xs: 'h5' }}}>13:00 – 17:00</Typography>
                                </Stack>

                            </Stack>
                            <Stack direction="row" spacing={1} sx={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}
                                divider={<Divider orientation="vertical" flexItem />}
                            >
                                <PlaceIcon fontSize="large" />
                                <Stack>
                                    <Typography sx={{typography: { sm: 'h4', xs: 'h5' }}}>Macquarie University City Campus</Typography>
                                    <Typography sx={{typography: { sm: 'h5', xs: 'h6' }}}>Level 24, Angel Place</Typography>
                                </Stack>
                            </Stack>
                            <Stack direction="row" spacing={1} sx={{ textAlign: 'center' }}>
                                <Stack>
                                    <Button variant="contained"
                                        sx={{
                                            backgroundColor: 'var(--primary-color)',
                                            borderRadius: '20px',
                                            mx: 4,
                                        }}
                                    >
                                        <Typography sx={{ fontWeight: 'bold',typography: { sm: 'h4', xs: 'body1' } }}>Get Ticket Here</Typography>
                                    </Button>
                                    <Typography sx={{ color: 'var(--primary-color)', typography: { sm: 'h5', xs: 'body1' } }}>Free Admission</Typography>
                                </Stack>
                            </Stack>
                        </Stack>
                    </Grid>
                </Grid>
            </Box>
        </Box>


        <Box>
            <Stack sx={{ color: 'var(--highlight-color)', textAlign: 'left', my: 5, mx: 20 }} >
                <Typography variant="h4">TSA NSW</Typography>
                <Typography variant="h4" sx={{fontWeight: 'bold'}}>Principal Sponsors</Typography>
            </Stack>
        </Box>
    </div>
}
export default Home