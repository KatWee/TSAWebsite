import NavBar from "../components/NavBar"

import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import Stack from '@mui/material/Stack';
import Button from "@mui/material/Button";

import AutoAwesomeMotionIcon from '@mui/icons-material/AutoAwesomeMotion';
import GroupsIcon from '@mui/icons-material/Groups';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import MapIcon from '@mui/icons-material/Map';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SendIcon from '@mui/icons-material/Send';

function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
};

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `tabpanel-${index}`,
    };
}

const tabs = ["Thai Foodie Pass", "Event Sponsorship", "Annual Sponsorship"]

const eventSponsor = [{
    tier: 'GOLD',
    monetary: '$1,000',
    inKind: '$1,500+',
    benefits: [
        'Title sponsorship',
        'Event branding placement',
        'Digital media exposure',
        'On-site acknowledgement & recofnition'
    ],
    mainColor: '#F0D080',
    backgroundColor: 'var(--primary-color)',
    textColor: 'white'
}, {
    tier: 'SILVER',
    monetary: '$5000',
    inKind: '$750-$1,499',
    benefits: [
        'Event branding placement',
        'Digital media exposure',
        'On-site acknowledgement & recofnition'
    ],
    mainColor: 'white',
    backgroundColor: 'var(--secondary-color)',
    textColor: 'white'
}, {
    tier: 'BRONZE',
    monetary: '$200',
    inKind: '$300-$749',
    benefits: [
        'Digital media exposure',
        'On-site acknowledgement & recofnition'
    ],
    mainColor: 'var(--secondary-color)',
    backgroundColor: 'var(--tertiary-color)',
    textColor: 'var(--primary-color)'
},]

const annualSponsor = [{
    tier: 'PRINCIPAL',
    monetary: '$3,000+',
    benefits: [
        'Title sponsor in 3 major events incl. branding',
        'Comprehensive annual brand presence',
        'Annual digital media exposure',
        'Premium visibility & recofnition'
    ],
    mainColor: '#F0D080',
    backgroundColor: 'var(--primary-color)',
    textColor: 'white'
}, {
    tier: 'SILVER',
    monetary: '$1,500-$2,999',
    benefits: [
        'Title sponsor in 1 major events incl. branding',
        'Comprehensive annual brand presence',
        'Annual digital media exposure',
        'Premium visibility & recofnition'
    ],
    mainColor: 'white',
    backgroundColor: 'var(--secondary-color)',
    textColor: 'white'
}, {
    tier: 'BRONZE',
    monetary: '$800-$1,499',
    benefits: [
        'Annual digital media exposure',
        'On-site acknowledgement & recofnition'
    ],
    mainColor: 'var(--secondary-color)',
    backgroundColor: 'var(--tertiary-color)',
    textColor: 'var(--primary-color)'
},]

function PartnershipSponsorship() {

    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };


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
                <Typography sx={{ fontWeight: 'bold !important', typography: { sm: 'h3', xs: 'h5' } }}>Partnership & Sponsorship</Typography>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'white', opacity: 0.8, mt: 4 }}>
                    Support the Thai student community in NSW and connent your brand with 250+ engaged members across four major universities.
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
                    THREE WAYS TO PARTNER WITH TSA NSW
                </Typography>
            </Box>

            <Box sx={{ mx: 5 }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs
                        value={value}
                        onChange={handleChange}
                        aria-label="basic tabs example"
                        centered
                        sx={{
                            '& .MuiTabs-indicator': {
                                backgroundColor: 'var(--primary-color)',
                            },
                        }}
                    >
                        {tabs.map((tab, index) => (
                            <Tab label={tab} {...a11yProps({ index })}
                                sx={{
                                    typography: { xs: 'body1', sm: 'h5' },
                                    '&.Mui-selected': {
                                        color: 'var(--primary-color)',
                                    },
                                }} />
                        ))}
                    </Tabs>
                </Box>

                <TabPanel value={value} index={0} >
                    <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--highlight-color)' }}>
                        RESTAURANT PARTNERSHIP
                    </Typography>
                    <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                        Thai Foodie Pass Program
                    </Typography>
                    <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2 }}>
                        Join TSA NSW's restaurant partnership program and get your restaurant in front of 350+ Thai students across NSW. Partner restaueants offer an exclusive member discount and receive meaningful  promotion in return - at no cost to join.
                    </Typography>

                    <Grid container spacing={1} rowSpacing={1} sx={{ mt: 2, justifyContent: 'center' }}>
                        <Grid size={12} sx={{ backgroundColor: 'var(--primary-color)', borderRadius: '20px', p: 3 }}>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--secondary-color)' }}>
                                WHAT YOUR RESTAURANT RECEIVES
                            </Typography>
                            <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'white' }}>
                                Thai Foodie Pass Partner Benefits
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'white', opacity: 0.8, }}>
                                Eveything below is provided free of charge to all partner restaurants.
                            </Typography>
                        </Grid>
                        <Grid size={12} container sx={{ p: 1, }}>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Stack direction="row" spacing={1}>
                                    <AutoAwesomeMotionIcon sx={{
                                        fontSize: { xs: '1rem', sm: '2rem' }, backgroundColor: 'var(--primary-color)', color: 'white',
                                        p: 1, borderRadius: '20px'
                                    }} />
                                    <Stack direction="column">
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                            Dedicated promotional post
                                        </Typography>
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--secondary-color)' }}>
                                            Curated content shared across TSA NSW social media channels
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Stack direction="row" spacing={1}>
                                    <GroupsIcon sx={{
                                        fontSize: { xs: '1rem', sm: '2rem' }, backgroundColor: 'var(--primary-color)', color: 'white',
                                        p: 1, borderRadius: '20px'
                                    }} />
                                    <Stack direction="column">
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                            Member referrals
                                        </Typography>
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--secondary-color)' }}>
                                            Direct foot traffic from students and their wider networks.
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Grid>
                        </Grid>
                        <Grid size={12} container sx={{ p: 1, }}>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Stack direction="row" spacing={1}>
                                    <FormatListBulletedIcon sx={{
                                        fontSize: { xs: '1rem', sm: '2rem' }, backgroundColor: 'var(--primary-color)', color: 'white',
                                        p: 1, borderRadius: '20px'
                                    }} />
                                    <Stack direction="column">
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                            Website listing
                                        </Typography>
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--secondary-color)' }}>
                                            Featured on the TSA NSW partner restaurant directory.
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <Stack direction="row" spacing={1}>
                                    <MapIcon sx={{
                                        fontSize: { xs: '1rem', sm: '2rem' }, backgroundColor: 'var(--primary-color)', color: 'white',
                                        p: 1, borderRadius: '20px'
                                    }} />
                                    <Stack direction="column">
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                            Thai Eats Map listing
                                        </Typography>
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--secondary-color)' }}>
                                            Pinned on the interactive dining map shared with all members.
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </Grid>
                        </Grid>
                    </Grid>
                </TabPanel>

                <TabPanel value={value} index={1}>
                    <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--highlight-color)' }}>
                        EVENT SPONSORSHIP
                    </Typography>
                    <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                        Sponsor a TSA NSW event
                    </Typography>
                    <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2 }}>
                        Support individual TSA NSW events and gain direct brand exposure to our community. Choose a tier that suits your budget - monetary or in-kind contributions welcome.
                    </Typography>

                    <Grid container spacing={1} sx={{ mt: 2 }}>
                        {eventSponsor.map((sponsor) => (
                            <Grid size={{ xs: 12, md: 4 }}>
                                <Card sx={{
                                    border: '1px solid var(--secondary-color)',
                                    borderRadius: '20px',
                                    boxShadow: '0',
                                }}>
                                    <CardContent sx={{ backgroundColor: sponsor.backgroundColor }}>
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: sponsor.mainColor, mb: 2 }}>
                                            {sponsor.tier}
                                        </Typography>
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: sponsor.textColor, opacity: 0.8 }}>
                                            Monetary
                                        </Typography>
                                        <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: sponsor.textColor }}>
                                            {sponsor.monetary}
                                        </Typography>
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: sponsor.textColor, opacity: 0.8 }}>
                                            In-kind: {sponsor.inKind}
                                        </Typography>
                                    </CardContent>
                                    <CardContent sx={{ backgroundColor: 'var(--background-color)', minHeight: { xs: 'auto', lg: '15vw' } }}>
                                        <List>
                                            {sponsor.benefits.map((benefit) => (
                                                <ListItem disablePadding>
                                                    <ListItemIcon>
                                                        <CheckCircleIcon sx={{ color: 'var(--primary-color)' }} />
                                                    </ListItemIcon>
                                                    <ListItemText disableTypography >
                                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--primary-color)' }}>
                                                            {benefit}
                                                        </Typography>
                                                    </ListItemText>
                                                </ListItem>
                                            ))}
                                        </List>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </TabPanel>
                <TabPanel value={value} index={2}>
                    <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--highlight-color)' }}>
                        ANNAUL SPONSORSHIP
                    </Typography>
                    <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                        Become an annual TSA NSW sponsor
                    </Typography>
                    <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, mt: 2 }}>
                        Build a year-round relationship with the Thai student community. Annual sponsorship gives your brand ongoing visibility across all TSA NSW activities and events throughout the year.
                    </Typography>

                    <Grid container spacing={1} sx={{ mt: 2 }}>
                        {annualSponsor.map((sponsor) => (
                            <Grid size={{ xs: 12, md: 4 }}>
                                <Card sx={{
                                    border: '1px solid var(--secondary-color)',
                                    borderRadius: '20px',
                                    boxShadow: '0',
                                }}>
                                    <CardContent sx={{ backgroundColor: sponsor.backgroundColor }}>
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: sponsor.mainColor, mb: 2 }}>
                                            {sponsor.tier}
                                        </Typography>
                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: sponsor.textColor, opacity: 0.8 }}>
                                            Monetary
                                        </Typography>
                                        <Typography sx={{ typography: { xs: 'h5', sm: 'h4' }, fontWeight: 'bold !important', color: sponsor.textColor }}>
                                            {sponsor.monetary}
                                        </Typography>
                                    </CardContent>
                                    <CardContent sx={{ backgroundColor: 'var(--background-color)', minHeight: { xs: 'auto', lg: '15vw' } }}>
                                        <List>
                                            {sponsor.benefits.map((benefit) => (
                                                <ListItem disablePadding>
                                                    <ListItemIcon>
                                                        <CheckCircleIcon sx={{ color: 'var(--primary-color)' }} />
                                                    </ListItemIcon>
                                                    <ListItemText disableTypography >
                                                        <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'var(--primary-color)' }}>
                                                            {benefit}
                                                        </Typography>
                                                    </ListItemText>
                                                </ListItem>
                                            ))}
                                        </List>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </TabPanel>
            </Box>

            <Divider variant="middle" sx={{ my: 3, mx: 10, borderWidth: '1px' }} />

            <Box sx={{ my: 2, backgroundColor: 'var(--tertiary-color)', borderRadius: '20px', p: 3, mx: 5, }}>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                    Interested in partnering with TSA NSW?
                </Typography>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--secondary-color)' }}>
                    Get in touch at contact@thaistudentsnsw.au - we'd love to hear from you.
                </Typography>

                <Button href="mailto:contact@thaistudentsnsw.au" target="_blank" variant="outlined" sx={{
                    borderColor: 'var(--secondary-color)',
                    color: 'var(--highlight-color)',
                    fontWeight: 'bold',
                    mt: 1
                }}>
                    <SendIcon /> Get in touch
                </Button>
            </Box>
        </Box>
    </div>
}
export default PartnershipSponsorship

