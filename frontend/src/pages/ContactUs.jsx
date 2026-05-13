import NavBar from "../components/NavBar"

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';

import MQ from "../assets/mqthai.png";
import UNSW from "../assets/tss.png";
import USYD from "../assets/suthai.png";
import UTS from "../assets/uts.png";

const clubs = [{
    mail: 'mqthaisociery@gamil.com',
    pic: MQ
}, {
    mail: 'tss.unsw@gamil.com',
    pic: UNSW
}, {
    mail: 'suthai.usyd@gamil.com',
    pic: USYD
}, {
    mail: 'thai@activateuts.com.au',
    pic: UTS
},]

function ContactUs() {
    return <div>
        <NavBar />
        <Box sx={{
            color: 'var(--secondary-color)',
            display: 'flex',
            flexDirection: 'column',
            textAlign: 'center',
            mt: 10,
            mx: 5
        }}>
            <Typography sx={{ fontWeight: 'bold !important', fontStyle: 'italic', typography: { sm: 'h4', xs: 'body1' } }}>Get in Touch</Typography>
            <Typography sx={{ typography: { sm: 'h4', xs: 'body1' } }}>for general enquiries and collaborations</Typography>
            <Typography sx={{ fontWeight: 'bold !important', fontStyle: 'italic', typography: { sm: 'h2', xs: 'body1' } }}>contact@thaistudentsnsw.au</Typography>

            <Typography sx={{ typography: { sm: 'h4', xs: 'body1' }, mt: 5 }}>For university-specific enquiries, please reach out to your respective Thai student society</Typography>

            <Grid container rowSpacing={5} sx={{mt:5}}>
                {clubs.map((club) => (
                    <Grid key={club.mail} size={{xs:12, sm:6}}>
                        <Card sx={{
                            backgroundColor: 'var(--background-color)',
                            boxShadow: "none",
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            minHeight: {xs: 'auto', sm:'12vw'},
                        }}>
                            <Box
                                component="img"
                                sx={{
                                    width: { xs: "80px", sm: "150px" },
                                    height: "auto",
                                    mt: 'auto',
                                }}
                                src={club.pic}
                            />
                            <Typography component="a" href={`mailto:${club.mail}`} sx={{
                                typography: { sm: 'h5', xs: 'body1' },
                                textDecoration: 'none',
                                color: 'var(--secondary-color)',
                                fontWeight: 'bold !important',
                                mt: 'auto',
                            }}>
                                {club.mail}
                            </Typography>
                        </Card>
                    </Grid>
                ))}

            </Grid>



        </Box>
    </div>
}
export default ContactUs