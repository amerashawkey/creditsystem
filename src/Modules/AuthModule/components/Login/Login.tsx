 HEAD

import { Stack, TextField, Button, Typography, Divider, Link } from "@mui/material";
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../../../context/AuthContext";
import { jwtDecode } from 'jwt-decode';

export default function Login() {
  // استخدام useForm للتحقق من المدخلات
  let { register, formState: { errors }, handleSubmit } = useForm();
  
  // استدعاء دالة حفظ البيانات من الـ Context
  let { saveLoginData } = useContext(AuthContext);
  let navigate = useNavigate();


let onsubmit = async (data: any) => {
  try {
    let response = await axios.post('https://credithourssystemw.premiumasp.net/api/Auth/login', data);
    
   
    if (response.data.success && response.data.token) {
      localStorage.setItem('accessToken', response.data.token);
      saveLoginData();

      const userRole = response.data.role; 
      console.log( userRole);

    
      if (userRole === "Admin") {
        navigate('/admin', { replace: true });
      } else if (userRole === "Instructor") {
        navigate('/doctors/dashboarddoc', { replace: true });

      }else if(userRole === "StudentAffairs"){
          navigate('/student-affairs', { replace: true });

      }
       else {
       
        navigate('/', { replace: true });
      }
    }
  } catch (error) {
    console.log("Login Error:", error);
  }
}
  return (
    <Stack sx={{ margin: 'auto', m: 2 }}>
      <Typography variant="h5" sx={{ textAlign: 'center', fontWeight: 'bold' }}>
        Login to your account
      </Typography>

      <form onSubmit={handleSubmit(onsubmit)}>
        {/* حقل البريد الإلكتروني */}
        <TextField
          {...register('email', { required: 'This field is required' })}
          fullWidth
          type="email"
          label="Email"
          sx={{ display: 'block', margin: '2rem 0', width: "350px" }}
          error={!!errors.email}
          helperText={errors.email?.message as React.ReactNode}
        />

        {/* حقل كلمة المرور */}
        <TextField
          {...register('password', { required: 'This field is required' })}
          fullWidth
          type="password"
          label="Password"
          sx={{ display: 'block', margin: '0.5rem 0' }}
          error={!!errors.password}
          helperText={errors.password?.message as React.ReactNode}
        />

        {/* رابط نسيت كلمة المرور */}
        <Link component={RouterLink} to="/forgetpass" underline="hover"
          sx={{ display: "block", textAlign: "right", m: 1, fontSize: 14 }}
        >
          Forgot Password?
        </Link>

      
        <Button 
          type="submit" 
          fullWidth 
          variant="contained" 
          sx={{ backgroundColor: '#394188', marginBottom: '1rem', py: 1.5 }}
        >
          Login
        </Button>

        <Divider sx={{ my: 2 }}>Are You Student?</Divider>
      </form>

      
      <Button 
        onClick={() => navigate('/register')}
        variant="contained" 
        sx={{ bgcolor: "#2E7D6B", mb: 2 }}
      >
        Register Here
      </Button>
    </Stack>
  );
}

 