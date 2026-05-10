import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function SocialButton({name, link}) {
  return (
    <Button variant="outlined" href={link} target="_blank" sx={{
        color: 'var(--primary-color)',
        borderColor: 'var(--primary-color)',
        borderRadius: '60px',
        borderWidth: '2px',
    }}>
        <Typography variant="h4" sx={{ color: 'var(--primary-color)',fontStyle: 'italic' ,
          typography: { sm: 'h4', xs: 'body1' }
        }}>{name}</Typography>
    </Button>
  );
}
