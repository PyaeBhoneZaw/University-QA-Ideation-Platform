import React, { useState } from 'react';
import { Box, Paper, Typography, TextField, Button, FormControlLabel, Checkbox } from '@mui/material';
import backgroundImage from '../assets/images/login_background.jpg';
import { useNavigate } from 'react-router-dom';
import { User, UserRole } from '../types/user';

type LoginProps = {
  setUser: (user: User) => void;
};

const Login: React.FC<LoginProps> = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  // const role:UserRole = 'admin';
  // const role:UserRole = 'manager';
  // const role:UserRole = 'coordinator';
  const role: UserRole = 'staff';
  
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const loggedInUser: User = {
      id: '123',
      fullname: 'Aung Aung',
      role,
      email: 'admin@email.com', 
      phone: '12345678',
      department: 'IT',
    };

    localStorage.setItem('user', JSON.stringify(loggedInUser));

    setUser(loggedInUser);

    navigate('/');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundImage: `url(${backgroundImage})`,
        opacity: 0.7,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: '100%',
          maxWidth: 400,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderRadius: 2,
        }}
      >
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
            University of Smith
          </Typography>
          <Typography variant="subtitle1" sx={{ color: 'primary.main' }}>
            Login to Continue
          </Typography>
        </Box>

        {/* Form */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}
        >
          <TextField
            label="Email"
            type="email"
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 20,
                '& input': { 
                  color: 'black',
                },
              },
            }}
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 20,
                '& input': { 
                  color: 'black',
                },
              },
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
            }
            label={<Typography color="primary">Remember Me</Typography>}
          />
          <Button variant="contained" color="primary" type="submit" fullWidth sx={{ borderRadius: 20 }}>
            Login
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Login;
