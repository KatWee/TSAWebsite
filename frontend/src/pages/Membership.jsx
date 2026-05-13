import NavBar from "../components/NavBar"

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';

import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import StarIcon from '@mui/icons-material/Star';
import LocalDiningIcon from '@mui/icons-material/LocalDining';


const unis = [{
    uni: "MQ",
    uni_fullname: "Macquarie University",
    club: "Macquarie University Thai Society (MQ Thai)",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSeUqXecqTPdsl1SLWNSdkHQKbokwC16wH8Ty5c9XjAwtAF4XQ/viewform"
}, {
    uni: "UNSW",
    uni_fullname: "University of New South Wales",
    club: "Thai Students Society of UNSW (TSS UNSW)",
    link: "https://campus.hellorubric.com/?tab=memberships&s=8886"
}, {
    uni: "USYD",
    uni_fullname: "University of Sydney",
    club: "Sydney University Thai Society (SU Thai)",
    link: "https://usu.edu.au/clubs/thai-students-association/"
}, {
    uni: "UTS",
    uni_fullname: "University of Technology Sydney",
    club: "UTS Thai Society (UTS Thai)",
    link: "https://www.activateuts.com.au/clubs/thai-society/"
}]

function Membership() {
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
                <Typography sx={{ fontWeight: 'bold !important', typography: { sm: 'h2', xs: 'h4' } }}>Become a TSA NSW member</Typography>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'white', opacity: 0.8, mt: 4 }}>
                    Join 350+ Thai students across New South Wales and unlock exclusive perks, events, and dining discounts.
                </Typography>
            </Box>

            <Box sx={{
                color: 'var(--text-color)',
                display: 'flex',
                flexDirection: 'column',
                px: 5,
                py: 2,
            }}>

                <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--text-color)' }}>
                    MEMBERSHIP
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
                            <ConfirmationNumberIcon sx={{
                                fontSize: { xs: '2rem', sm: '3rem' }, backgroundColor: 'var(--primary-color)', color: 'white',
                                p: 1, borderRadius: '20px'
                            }} />
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                Discounted event tickets
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--text-color)' }}>
                                Member pricing on all TSA NSW events throughout the year.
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
                            <StarIcon sx={{
                                fontSize: { xs: '2rem', sm: '3rem' }, backgroundColor: 'var(--primary-color)', color: 'white',
                                p: 1, borderRadius: '20px'
                            }} />
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                Exclusive member events
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--text-color)' }}>
                                Private gatherings and experiences open to members only.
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
                            <LocalDiningIcon sx={{
                                fontSize: { xs: '2rem', sm: '3rem' }, backgroundColor: 'var(--primary-color)', color: 'white',
                                p: 1, borderRadius: '20px'
                            }} />
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                Thai Foodie Pass
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2, color: 'var(--text-color)' }}>
                                Dining & drinks discounts at partner Thai restaurants across NSW.
                            </Typography>
                        </Card>
                    </Grid>
                </Grid>
            </Box>

            <Box sx={{ my: 2, backgroundColor: 'var(--primary-color)', borderRadius: '20px', p: 3, mx: 5, }}>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'white' }}>
                    Thai Foodie Pass - included with your membership
                </Typography>
                <Typography sx={{ typography: { xs: 'body2', sm: 'body1' }, color: 'white', opacity: 0.8, fontWeight: 'bold !important' }}>
                    Show your TSA NSW membership card at any partner restaurant to unlock exclusive discounts on food and drinks. All partner restaurants will be featured on the Map launching June 2026 - your guide to authentic Thai dining across NSW
                </Typography>
            </Box>

            <Divider variant="middle" sx={{ my: 3, mx: 10, borderWidth: '1px' }} />

            <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--secondary-color)', mx: 5 }}>
                APPLY THROUGH YOUR UNIVERSITY THAI SOCIETY
            </Typography>

            <Grid container spacing={2} sx={{ mx: 5, my: 3 }} rowSpacing={1}>
                {unis.map((uni) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={uni.uni}>
                        <Card sx={{
                            backgroundColor: 'var(--background-color)',
                            border: '1px solid var(--secondary-color)',
                            borderRadius: '20px',
                            borderColor: 'var(--secondary-color)',
                            boxShadow: '0',
                            minHeight: { xs: '35vw', md: 'auto' }
                        }}>
                            <CardActionArea href={uni.link} target="_blank" sx={{ p: 3, }}>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--secondary-color)', fontWeight: 'bold !important' }}>
                                    {uni.uni}
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                    {uni.uni_fullname}
                                </Typography>

                                <Divider sx={{ my: 1, borderWidth: '1px' }} />

                                <Typography sx={{
                                    typography: { xs: 'body1', sm: 'h5' },
                                    fontWeight: 'bold !important',
                                    color: 'var(--primary-color)',
                                }}>
                                    {uni.club}
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--secondary-color)' }}>
                                    Link to apply
                                </Typography>
                            </CardActionArea>

                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--secondary-color)', fontWeight: 'bold !important', mx: 5 }}>
                Not at one of these universities? Contact <Box component="span" sx={{ color: 'var(--primary-color)' }}>TSA NSW</Box> directly to find out about membership options available to you
            </Typography>

            <Divider variant="middle" sx={{ my: 3, mx: 10, borderWidth: '1px' }} />

            <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--secondary-color)', mx: 5 }}>
                HOW TO JOIN
            </Typography>

            <Box sx={{ mx: 5, mb: 3 }} >
                <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--primary-color)', }}>
                    1.Find your university's Thai society
                </Typography>
                <Typography sx={{ typography: { xs: 'h6', sm: 'h5' }, color: 'var(--secondary-color)' }}>
                    Locate your society from the list above - each one manages TSA NSW membership for their campus.
                </Typography>
                <Divider sx={{ my: 1, borderWidth: '1px' }} />
                <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--primary-color)', }}>
                    2.Reach out and apply
                </Typography>
                <Typography sx={{ typography: { xs: 'h6', sm: 'h5' }, color: 'var(--secondary-color)' }}>
                    Contact the society directly through thier social media or email to begin your membership application
                </Typography>
                <Divider sx={{ my: 1, borderWidth: '1px' }} />
                <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--primary-color)', }}>
                    3.Receive your membership
                </Typography>
                <Typography sx={{ typography: { xs: 'h6', sm: 'h5' }, color: 'var(--secondary-color)' }}>
                    Once approved, you'll recieve your TSA NSW membership card and access to all benefits including the Thai Foodie Pass.
                </Typography>
            </Box>
        </Box>
    </div>
}
export default Membership