import NavBar from "../components/NavBar"

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';

import GroupIcon from '@mui/icons-material/Group';
import CelebrationIcon from '@mui/icons-material/Celebration';
import LiveHelpIcon from '@mui/icons-material/LiveHelp';

function AboutUs() {
    return <div>
        <NavBar />

        <Box sx={{ mt: 5 }}>
            <Box sx={{
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                px: 5,
                py: 5,
            }}>
                <Typography sx={{ fontWeight: 'bold !important', typography: { sm: 'h3', xs: 'h5' } }}>Welcome to</Typography>
                <Typography sx={{ fontWeight: 'bold !important', typography: { sm: 'h2', xs: 'h4' } }}>TSA NSW</Typography>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'white', opacity: 0.8, mt: 4 }}>
                    A vibrant community connecting Thai students, recent graduates, and friends of Thailand across New South Wales - here to make your time in Australia more connected, more supported, and more meaningful.
                </Typography>
            </Box>

            <Box sx={{
                backgroundColor: 'var(--secondary-color)',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                px: 5,
                py: 2,
            }}>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'white' }}>
                    A FAMILY OF FOUR THAI STUDENTS SOCIETIES ACROSS NSW
                </Typography>
            </Box>

            <Box sx={{
                color: 'var(--text-color)',
                display: 'flex',
                flexDirection: 'column',
                px: 5,
                py: 2,
            }}>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--highlight-color)' }}>
                    WHO WE ARE
                </Typography>
                <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                    Built by students, for students
                </Typography>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2 }}>
                    TSA NSW was founded to create a genuine support network for Thai students studeing in acroos New South Wales. We know that life abroad can be exciting and overwhelming at the same time - new city, new systems, new everything. TSA NSW exists to make that transition smoother and that journey far more enjoyable.
                </Typography>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2 }}>
                    Whether you just arrived or have been here for years, you'll find a place here - through commnity events, university partnerships, cultural celebrations, and everyday connection with people who get it.
                </Typography>

            </Box>

            <Divider variant="middle" sx={{ my: 3, mx: 10, borderWidth: '1px' }} />

            <Box sx={{
                color: 'var(--text-color)',
                display: 'flex',
                flexDirection: 'column',
                px: 5,
                py: 2,
            }}>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--highlight-color)' }}>
                    WHAT WE STAND FOR
                </Typography>
                <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                    Connecting-Supporting-Celebrating
                </Typography>

                <Grid container spacing={1} sx={{ mt: 2, justifyContent: 'center' }} rowSpacing={1}>
                    <Grid size={{ xs: 12, sm: 4 }} sx={{
                        display: 'flex',
                        justifyContent: 'left',
                    }}>
                        <Card sx={{
                            backgroundColor: 'var(--background-color)',
                            p: 3,
                            border: '1px solid var(--secondary-color)',
                            borderRadius: '20px',
                            borderColor: 'var(--secondary-color)',
                            boxShadow: '0',
                            minHeight: '10vw'
                        }}>
                            <GroupIcon sx={{
                                fontSize: { xs: '2rem', sm: '3rem' }, backgroundColor: 'var(--primary-color)', color: 'white',
                                p: 1, borderRadius: '20px'
                            }} />
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                Community
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--highlight-color)' }}>
                                A welcoming space for Thai students and graduates across all four member universities.
                            </Typography>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }} sx={{
                        display: 'flex',
                        justifyContent: 'left',
                    }}>
                        <Card sx={{
                            backgroundColor: 'var(--background-color)',
                            p: 3,
                            border: '1px solid var(--secondary-color)',
                            borderRadius: '20px',
                            borderColor: 'var(--secondary-color)',
                            boxShadow: '0',
                            minHeight: '10vw'
                        }}>
                            <CelebrationIcon sx={{
                                fontSize: { xs: '2rem', sm: '3rem' }, backgroundColor: 'var(--primary-color)', color: 'white',
                                p: 1, borderRadius: '20px'
                            }} />
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                Culture
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--highlight-color)' }}>
                                Celebrating Thai identity, traditions, and culture in everything we do.
                            </Typography>
                        </Card>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }} sx={{
                        display: 'flex',
                        justifyContent: 'left',
                    }}>
                        <Card sx={{
                            backgroundColor: 'var(--background-color)',
                            p: 3,
                            border: '1px solid var(--secondary-color)',
                            borderRadius: '20px',
                            borderColor: 'var(--secondary-color)',
                            boxShadow: '0',
                            minHeight: '10vw'
                        }}>
                            <LiveHelpIcon sx={{
                                fontSize: { xs: '2rem', sm: '3rem' }, backgroundColor: 'var(--primary-color)', color: 'white',
                                p: 1, borderRadius: '20px'
                            }} />
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                Support
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--highlight-color)' }}>
                                Practical and social support to help members thrive while studying abroad.
                            </Typography>
                        </Card>
                    </Grid>
                </Grid>
            </Box>

            <Divider variant="middle" sx={{ my: 3, mx: 10, borderWidth: '1px' }} />

            <Box sx={{
                color: 'var(--text-color)',
                display: 'flex',
                flexDirection: 'column',
                px: 5,
                py: 2,
            }}>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--highlight-color)' }}>
                    OUR STRUCTURE
                </Typography>
                <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                    A family of four Thai student societies
                </Typography>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2 }}>
                    TSA NSW is the umbrella organisation connecting four university-based Thai societies across New South Wales, each serving their own campus community while contributing to a shared network of 350+ active members.
                </Typography>

                <Grid container spacing={1} rowSpacing={1} sx={{ mt: 2, justifyContent: 'center', backgroundColor: 'var(--primary-color)', borderRadius: '20px', p: 3 }}>
                    <Grid size={12}>
                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'white' }}>
                            TSA NWS - Thai Students Association of NSW
                        </Typography>
                    </Grid>
                    <Grid container size={12} spacing={2}>
                        <Grid size={{ xs: 12, sm: 3 }}>
                            <Card sx={{
                                backgroundColor: 'var(--background-color)',
                                py: 3,
                                border: '1px solid var(--secondary-color)',
                                borderRadius: '20px',
                                borderColor: 'var(--secondary-color)',
                                boxShadow: '0',
                                textAlign: 'center',
                                minHeight: { xs: '15vw', md: 'auto' }
                            }}>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                    MQ
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--highlight-color)' }}>
                                    MQ Thai Society
                                </Typography>
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 3 }}>
                            <Card sx={{
                                backgroundColor: 'var(--background-color)',
                                py: 3,
                                border: '1px solid var(--secondary-color)',
                                borderRadius: '20px',
                                borderColor: 'var(--secondary-color)',
                                boxShadow: '0',
                                textAlign: 'center',
                                minHeight: { xs: '15vw', md: 'auto' }
                            }}>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                    UNSW
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--highlight-color)' }}>
                                    TSS UNSW
                                </Typography>
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 3 }}>
                            <Card sx={{
                                backgroundColor: 'var(--background-color)',
                                py: 3,
                                border: '1px solid var(--secondary-color)',
                                borderRadius: '20px',
                                borderColor: 'var(--secondary-color)',
                                boxShadow: '0',
                                textAlign: 'center',
                                minHeight: { xs: '15vw', md: 'auto' }
                            }}>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                    UTS
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--highlight-color)' }}>
                                    UTS Thai Society
                                </Typography>
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 3 }}>
                            <Card sx={{
                                backgroundColor: 'var(--background-color)',
                                py: 3,
                                border: '1px solid var(--secondary-color)',
                                borderRadius: '20px',
                                borderColor: 'var(--secondary-color)',
                                boxShadow: '0',
                                textAlign: 'center',
                                minHeight: { xs: '15vw', md: 'auto' }
                            }}>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                    USYD
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--highlight-color)' }}>
                                    SU Thai
                                </Typography>
                            </Card>
                        </Grid>
                    </Grid>
                </Grid>

                <Grid container spacing={1} rowSpacing={1} sx={{ mt: 2, justifyContent: 'center', backgroundColor: 'var(--background-color)', borderRadius: '20px', p: 3, border: '1px solid var(--secondary-color)' }}>
                    <Grid size={12}>
                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--secondary-color)' }}>
                            NON-MEMBER PARTNERS
                        </Typography>
                    </Grid>
                    <Grid container size={12} spacing={2}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Card sx={{
                                backgroundColor: 'var(--background-color)',
                                py: 3,
                                border: '1px solid var(--secondary-color)',
                                borderRadius: '20px',
                                borderColor: 'var(--secondary-color)',
                                boxShadow: '0',
                                textAlign: 'center',
                                minHeight: { xs: '15vw', md: 'auto' }
                            }}>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                    University of Melbourne
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--highlight-color)' }}>
                                    MUTSA
                                </Typography>
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Card sx={{
                                backgroundColor: 'var(--background-color)',
                                py: 3,
                                border: '1px solid var(--secondary-color)',
                                borderRadius: '20px',
                                borderColor: 'var(--secondary-color)',
                                boxShadow: '0',
                                textAlign: 'center',
                                minHeight: { xs: '15vw', md: 'auto' }
                            }}>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                    University of Queensland
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--highlight-color)' }}>
                                    UQ TSA
                                </Typography>
                            </Card>
                        </Grid>
                    </Grid>
                </Grid>

                <Grid container spacing={1} rowSpacing={1} sx={{ mt: 2, backgroundColor: 'var(--primary-color)', borderRadius: '20px', p: 3, }}>
                    <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'white' }}>
                        Endorsed and supported by the Royal Thai Consulate-General, Sydney
                    </Typography>
                </Grid>
            </Box>

            <Divider variant="middle" sx={{ my: 3, mx: 10, borderWidth: '1px' }} />

            <Box sx={{
                color: 'var(--text-color)',
                display: 'flex',
                flexDirection: 'column',
                px: 5,
                py: 2,
            }}>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--highlight-color)' }}>
                    ORGANISATION DETAILS
                </Typography>
                <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                    Registered asscoiation
                </Typography>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2 }}>
                    TSA NSW is a formally registered not-for-profit incorporated association in New South Wales.
                </Typography>

                <Grid container spacing={1} sx={{ mt: 2, backgroundColor: 'var(--tertiary-color)', borderRadius: '20px', p: 3 }}>
                    <Grid size={12}>
                        <Stack direction="row">
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--secondary-color)', fontWeight: 'bold !important' }}>
                                Registered name
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--primary-color)', textAlign: 'right', flexGrow: 1, fontWeight: 'bold !important' }}>
                                Thai Students Association of New South Wales Inc.
                            </Typography>
                        </Stack>
                        <Divider sx={{ my: 1, borderWidth: '1px' }} />
                    </Grid>
                    <Grid size={12}>
                        <Stack direction="row">
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--secondary-color)', fontWeight: 'bold !important' }}>
                                Incorporation number
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--primary-color)', textAlign: 'right', flexGrow: 1, fontWeight: 'bold !important' }}>
                                INC 2600396
                            </Typography>
                        </Stack>
                        <Divider sx={{ my: 1, borderWidth: '1px' }} />
                    </Grid>
                    <Grid size={12}>
                        <Stack direction="row">
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--secondary-color)', fontWeight: 'bold !important' }}>
                                ABN
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--primary-color)', textAlign: 'right', flexGrow: 1, fontWeight: 'bold !important' }}>
                                75 843 675 426
                            </Typography>
                        </Stack>
                    </Grid>
                </Grid>
            </Box>
        </Box>
    </div>
}
export default AboutUs