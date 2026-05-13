import NavBar from "../components/NavBar";

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from "@mui/material/Button";

import ArrowForwardIcon from '@mui/icons-material/ArrowForward';


const executives = [{
    nameTH: "กฤษณ์ พรหมโรกุล",
    name: "Krit Promrokul",
    position: "President of TSA NSW"
}, {
    nameTH: "ศุภิสรา งามประเสริฐพงศ์",
    name: "Supisara Ngamprasertpong",
    position: "Vice-President (Finance&Operations)"
}, {
    nameTH: "ฉัฐวีณ์ นันทวิมลชัย",
    name: "Chatawee Nanvimolchai",
    position: "Vice-President (Student Experience)"
}, {
    nameTH: "ณหทัย อนุภาพพันธ์",
    name: "Nahatai Anupapphan",
    position: "Vice-President (Academic&Career)"
}]

const workings = [{
    nameTH: "อภิชญา ทองดีเลิศ",
    name: "Apichaya Thongdeelert",
    position: "General Secretary"
},
{
    nameTH: "เฌอฟ้า เลิศลาภวสิน",
    name: "Cherfah Letlarpawasin",
    position: "External Relations Director"
},
{
    nameTH: "ณภัทร สยุมภูรจินันท์",
    name: "Napat Sayumpoorujinant",
    position: "Financial Director"
},
{
    nameTH: "ปีย์ จารุศร",
    name: "Piya Charusorn",
    position: "Legal Director"
},
{
    nameTH: "ชัญญา ลิ้มสถิรานันท์",
    name: "Chanya Limsathiranan",
    position: "Event Director"
},
{
    nameTH: "อภิสรา สีเพชรเหลือง",
    name: "Apisara Siphetlueang",
    position: "Academic Director"
},
{
    nameTH: "ภัทรนันท์ อนุชาติชัยกุล",
    name: "Pataranunt Anuchartchaikul",
    position: "Marketing Director"
}, {
    nameTH: "สายดนตรี บุญรัชต์",
    name: "Saidontree Boonyarud",
    position: "Communication Director"
}]

const unis = [{
    nameTH: "ณภัทร วรวงศ์",
    name: "Napat Woarawong",
    position: "President",
    uni: "MQ",
    club: "Macquarie University Thai Society (MQ Thai)"
}, {
    nameTH: "ปีย์ จารุศร",
    name: "Piya Charusorn",
    position: "President",
    uni: "UNSW",
    club: "Thai Students Society of UNSW (TSS UNSW)"
}, {
    nameTH: "ชัญญา ลิ้มสถิรานันท์",
    name: "Chanya Limsathiranan",
    position: "President",
    uni: "USYD",
    club: "Sydney University Thai Society (SU Thai)"
}, {
    nameTH: "นรภัทร กิตติวิเศษ",
    name: "Norapat Kittivises",
    position: "President",
    uni: "UTS",
    club: "UTS Thai Society (UTS Thai)"
}]

function Committee() {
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
                <Typography sx={{ fontWeight: 'bold !important', typography: { sm: 'h3', xs: 'h5' } }}>Meet the Committee</Typography>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, color: 'white', opacity: 0.8, mt: 2 }}>
                    The people leading TSA NSW
                </Typography>
            </Box>

            <Box sx={{
                backgroundColor: 'var(--secondary-color)',
                color: 'white',
                px: 5,
                py: 2,
            }}>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'white' }}>
                    CURRENT COMMITTEE 2026
                </Typography>
            </Box>

            <Typography sx={{
                typography: { xs: 'body1', sm: 'h5' },
                fontWeight: 'bold !important',
                color: 'var(--primary-color)',
                m: 3,
                px: 3,
                border: '1px solid var(--secondary-color)',
                borderRadius: '50px',
                width: 'fit-content'
            }}>
                EXECUTIVE MEMBERS
            </Typography>

            <Grid container spacing={2} sx={{ mx: 5 }} rowSpacing={1}>
                {executives.map((person) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={person.name}>
                        <Card sx={{
                            backgroundColor: 'var(--background-color)',
                            p: 3,
                            border: '1px solid var(--secondary-color)',
                            borderRadius: '20px',
                            borderColor: 'var(--secondary-color)',
                            boxShadow: '0',
                            minHeight: { xs: '20vw', md: 'auto' }
                        }}>
                            <Typography sx={{ typography: { xs: 'body2', sm: 'body1' }, color: 'var(--secondary-color)', fontFamily: "Sarabun" }}>
                                {person.nameTH}
                            </Typography>
                            <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                {person.name}
                            </Typography>
                            <Typography sx={{
                                typography: { xs: 'body2', sm: 'body1' },
                                fontWeight: 'bold !important',
                                color: 'white',
                                backgroundColor: 'var(--primary-color)',
                                borderRadius: '10px',
                                width: 'fit-content',
                                px: 2,
                            }}>
                                {person.position}
                            </Typography>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Divider variant="middle" sx={{ my: 3, mx: 10, borderWidth: '1px' }} />

            <Typography sx={{
                typography: { xs: 'body1', sm: 'h5' },
                fontWeight: 'bold !important',
                color: 'var(--primary-color)',
                m: 3,
                px: 3,
                border: '1px solid var(--secondary-color)',
                borderRadius: '50px',
                width: 'fit-content'
            }}>
                WORKING GROUP
            </Typography>

            <Grid container spacing={2} sx={{ mx: 5 }} rowSpacing={1}>
                {
                    workings.map((person) => (
                        <Grid size={{ xs: 12, sm: 6 }} key={person.name}>
                            <Card sx={{
                                backgroundColor: 'var(--background-color)',
                                p: 3,
                                border: '1px solid var(--secondary-color)',
                                borderRadius: '20px',
                                borderColor: 'var(--secondary-color)',
                                boxShadow: '0',
                                minHeight: { xs: '20vw', md: 'auto' }
                            }}>
                                <Typography sx={{ typography: { xs: 'body2', sm: 'body1' }, color: 'var(--secondary-color)', fontFamily: "Sarabun" }}>
                                    {person.nameTH}
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                    {person.name}
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body2', sm: 'body1' }, color: 'var(--secondary-color)', fontFamily: "Sarabun" }}>
                                    {person.position}
                                </Typography>
                            </Card>
                        </Grid>
                    ))
                }
            </Grid>

            <Divider variant="middle" sx={{ my: 3, mx: 10, borderWidth: '1px' }} />

            <Typography sx={{
                typography: { xs: 'body1', sm: 'h5' },
                fontWeight: 'bold !important',
                color: 'var(--primary-color)',
                m: 3,
                px: 3,
                border: '1px solid var(--secondary-color)',
                borderRadius: '50px',
                width: 'fit-content'
            }}>
                UNIVERSITY GROUP REPRESENTATIVES
            </Typography>

            <Grid container spacing={2} sx={{ mx: 5 }} rowSpacing={1}>
                {
                    unis.map((person) => (
                        <Grid size={{ xs: 12, sm: 6 }} key={person.name}>
                            <Card sx={{
                                backgroundColor: 'var(--background-color)',
                                p: 3,
                                border: '1px solid var(--secondary-color)',
                                borderRadius: '20px',
                                borderColor: 'var(--secondary-color)',
                                boxShadow: '0',
                                minHeight: { xs: '20vw', md: 'auto' },
                                textAlign: 'center',
                                display: "flex",
                                flexDirection: 'column',
                                alignItems: 'center'
                            }}>
                                <Typography sx={{
                                    typography: { xs: 'body2', sm: 'body1' },
                                    fontWeight: 'bold !important',
                                    color: 'white',
                                    backgroundColor: 'var(--primary-color)',
                                    borderRadius: '10px',
                                    width: 'fit-content',
                                    px: 2,
                                }}>
                                    {person.uni}
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body2', sm: 'body1' }, color: 'var(--secondary-color)', fontFamily: "Sarabun" }}>
                                    {person.nameTH}
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'var(--primary-color)' }}>
                                    {person.name}
                                </Typography>
                                <Typography sx={{ typography: { xs: 'body2', sm: 'body1' }, color: 'var(--secondary-color)', fontFamily: "Sarabun" }}>
                                    {person.position}, {person.club}
                                </Typography>
                            </Card>
                        </Grid>
                    ))
                }
            </Grid>

            <Divider variant="middle" sx={{ my: 3, mx: 10, borderWidth: '1px' }} />

            <Typography sx={{
                typography: { xs: 'body1', sm: 'h5' },
                fontWeight: 'bold !important',
                color: 'var(--primary-color)',
                m: 3,
                px: 3,
                border: '1px solid var(--secondary-color)',
                borderRadius: '50px',
                width: 'fit-content'
            }}>
                ASSOCIATION CONSTITUTION
            </Typography>

            <Box sx={{ my: 2, backgroundColor: 'var(--primary-color)', borderRadius: '20px', p: 3, mx: 5, }}>
                <Typography sx={{ typography: { xs: 'body1', sm: 'h5' }, fontWeight: 'bold !important', color: 'white' }}>
                    TSA NSW Association Constitution
                </Typography>

                <Button href="https://drive.google.com/file/d/1QKvu1kM-tpEmrCHPkaCCtQ1BeH5Y17HE/view" target="_blank" variant="contained" sx={{
                    backgroundColor: 'white',
                    color: 'var(--highlight-color)',
                    fontWeight: 'bold',
                    mt: 1
                }}>
                    <ArrowForwardIcon />Read now
                </Button>
            </Box>
        </Box>
    </div>
}
export default Committee