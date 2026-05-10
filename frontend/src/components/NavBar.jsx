import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Drawer from '@mui/material/Drawer';

import Logo from "../assets/tsaBlackLogo.png";

import '../App.css';

const pages = [
    {
        name: 'About Us',
        link: '/aboutus'
    },
    {
        name: 'Committee',
        link: '/committee'
    },
    {
        name: 'Events',
        link: '/events'
    },
    {
        name: 'Membership',
        link: '/membership'
    },
    {
        name: 'Partnership&Sponsorship',
        link: '/partnership-sponsorship'
    },
    {
        name: 'Contact Us',
        link: '/contactus'
    }
];
const settings = ['My Profile', 'My Ticket', 'Logout'];

function ResponsiveNavBar() {
    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);

    const [open, setOpen] = React.useState(false);

    const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
    };

    const DrawerList = (
        <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
            <List>
                {pages.map((page) => (
                    <ListItemButton key={page.name} href={page.link}>
                        <ListItem disablePadding>
                            <ListItemText primary={page.name} />
                        </ListItem>
                    </ListItemButton>

                ))}
            </List>
        </Box>
    );

    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    return (
        <AppBar position="inherit" elevation={0} sx={{
            backgroundColor: 'var(--background-color)',
            color: 'var(--secondary-color)',
            fontFamily: "{'IBM Plex Sans', 'sans-serif'}",
        }}>
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontWeight: 700,
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        Thai Students in NSW
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            aria-label="account of current user"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={toggleDrawer(true)}
                            color="inherit"
                        >
                            <MenuIcon />
                        </IconButton>
                        <Drawer open={open} onClose={toggleDrawer(false)} anchor={'right'}>
                            {DrawerList}
                        </Drawer>
                    </Box>
                    
                    <Box
                        component="img"
                        sx={{
                            maxHeight: 40,
                            maxWidth: 120,
                            display: { xs: 'flex', md: 'none' }, 
                            mr: 1 ,
                        }}
                        alt="TSA NSW"
                        src={Logo}
                    />
                    <Typography
                        variant="h5"
                        noWrap
                        component="a"
                        href="#app-bar-with-responsive-menu"
                        sx={{
                        mr: 2,
                        mt: 2,
                        display: { xs: 'flex', md: 'none' },
                        flexGrow: 1,
                        color: 'black',
                        textDecoration: 'none',
                        fontFamily: "{'IBM Plex Sans', 'sans-serif'}",
                        }}
                    >
                        TSA NSW
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        {pages.map((page) => (
                            <Button
                                key={page.name}
                                sx={{ my: 2, color: 'var(--secondary-color)', display: 'block' }}
                                href={page.link}
                            >
                                {page.name}
                            </Button>
                        ))}
                    </Box>
                    <Box sx={{ flexGrow: 0 }}>
                        <Tooltip title="Open settings">
                            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
                            </IconButton>
                        </Tooltip>
                        <Menu
                            sx={{ mt: '45px' }}
                            id="menu-appbar"
                            anchorEl={anchorElUser}
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            open={Boolean(anchorElUser)}
                            onClose={handleCloseUserMenu}
                        >
                            {settings.map((setting) => (
                                <MenuItem key={setting} onClick={handleCloseUserMenu}>
                                    <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                                </MenuItem>
                            ))}
                        </Menu>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}
export default ResponsiveNavBar;
