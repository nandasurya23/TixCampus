'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { 
  FiUser, 
  FiMail, 
  FiLock, 
  FiBriefcase, 
  FiEye, 
  FiEyeOff,
  FiArrowRight,
  FiCheckCircle 
} from 'react-icons/fi';
import { HiOutlineBuildingOffice } from 'react-icons/hi2';
import { BsShieldCheck } from 'react-icons/bs';
import { toast } from 'sonner';

const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Nama minimal 2 karakter')
    .max(50, 'Nama terlalu panjang')
    .regex(/^[a-zA-Z\s]*$/, 'Nama hanya boleh mengandung huruf dan spasi'),
  
  email: z
    .string()
    .email('Alamat email tidak valid')
    .min(5, 'Email terlalu pendek')
    .max(100, 'Email terlalu panjang'),
  
  password: z
    .string()
    .min(8, 'Password minimal 8 karakter')
    .regex(/[A-Z]/, 'Password harus mengandung minimal satu huruf besar')
    .regex(/[a-z]/, 'Password harus mengandung minimal satu huruf kecil')
    .regex(/[0-9]/, 'Password harus mengandung minimal satu angka'),
  
  organization: z
    .string()
    .min(2, 'Nama organisasi minimal 2 karakter')
    .max(100, 'Nama organisasi terlalu panjang'),
  
  phone: z
    .string()
    .min(10, 'Nomor telepon minimal 10 digit')
    .max(15, 'Nomor telepon terlalu panjang')
    .regex(/^[0-9+\-\s()]*$/, 'Format nomor telepon tidak valid')
    .optional(),
  
  terms: z
    .boolean()
    .refine(val => val === true, 'Anda harus menyetujui syarat dan ketentuan'),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function OrganizerRegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    watch,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
  });

  const password = watch('password', '');

  // Calculate password strength
  const calculatePasswordStrength = (pass: string) => {
    let strength = 0;
    if (pass.length >= 8) strength += 25;
    if (/[A-Z]/.test(pass)) strength += 25;
    if (/[a-z]/.test(pass)) strength += 25;
    if (/[0-9]/.test(pass)) strength += 25;
    setPasswordStrength(strength);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    calculatePasswordStrength(e.target.value);
  };

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    
    // Tampilkan loading toast
    const loadingToast = toast.loading('Mendaftarkan akun Anda...');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Validated data:', data);
      
      // Dismiss loading toast dan tampilkan success
      toast.dismiss(loadingToast);
      toast.success('Pendaftaran berhasil!', {
        description: 'Silakan cek email Anda untuk verifikasi akun.',
        duration: 5000,
      });
      
      // Reset form atau redirect ke halaman verifikasi
      // router.push('/verifikasi-email');
      
    } catch (error) {
      // Dismiss loading toast dan tampilkan error
      toast.dismiss(loadingToast);
      toast.error('Pendaftaran gagal!', {
        description: 'Terjadi kesalahan. Silakan coba lagi.',
        duration: 5000,
      });
      console.error('Registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 25) return 'bg-red-500';
    if (passwordStrength <= 50) return 'bg-orange-500';
    if (passwordStrength <= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength <= 25) return 'Lemah';
    if (passwordStrength <= 50) return 'Cukup';
    if (passwordStrength <= 75) return 'Baik';
    return 'Kuat';
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left side - Hero Section */}
      <div className="lg:w-1/2 bg-linear-to-br from-gray-600 to-gray-300 p-8 lg:p-12 flex flex-col justify-between text-white">
        <div>
          <div className="flex items-center space-x-2 mb-8">
            <HiOutlineBuildingOffice className="w-8 h-8" />
            <span className="text-xl font-bold">TixCampus</span>
          </div>
          
          <div className="max-w-md">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Kelola Event dengan Mudah
            </h1>
            <p className="text-lg opacity-90 mb-8">
              Bergabunglah dengan ribuan penyelenggara event yang telah mempercayai platform kami untuk membuat, mengelola, dan mengembangkan event mereka.
            </p>
            
            <div className="space-y-4">
              {[
                'Jangkau jutaan peserta potensial',
                'Alat manajemen event yang powerful',
                'Analitik dan insight real-time',
                'Pemrosesan pembayaran yang aman',
                'Dukungan khusus 24/7'
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <FiCheckCircle className="w-5 h-5 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-sm opacity-75">
          © 2026 TixCampus. Hak Cipta Dilindungi.
        </div>
      </div>

      {/* Right side - Registration Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Daftar Akun Organizer
              </h2>
              <p className="text-gray-600">
                Mulai perjalanan Anda dengan TixCampus hari ini
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiUser className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register('name')}
                    type="text"
                    placeholder="John Doe"
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.name ? 'border-red-500' : touchedFields.name ? 'border-green-500' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Alamat Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="nama@email.com"
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.email ? 'border-red-500' : touchedFields.email ? 'border-green-500' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Kata Sandi
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiLock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register('password', {
                      onChange: handlePasswordChange
                    })}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-10 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.password ? 'border-red-500' : touchedFields.password ? 'border-green-500' : 'border-gray-300'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPassword ? (
                      <FiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    ) : (
                      <FiEye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    )}
                  </button>
                </div>
                
                {/* Password Strength Indicator */}
                {password && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex space-x-1 flex-1">
                        <div className={`h-1 flex-1 rounded ${passwordStrength >= 25 ? getPasswordStrengthColor() : 'bg-gray-200'}`} />
                        <div className={`h-1 flex-1 rounded ${passwordStrength >= 50 ? getPasswordStrengthColor() : 'bg-gray-200'}`} />
                        <div className={`h-1 flex-1 rounded ${passwordStrength >= 75 ? getPasswordStrengthColor() : 'bg-gray-200'}`} />
                        <div className={`h-1 flex-1 rounded ${passwordStrength >= 100 ? getPasswordStrengthColor() : 'bg-gray-200'}`} />
                      </div>
                      <span className={`text-xs font-medium ml-2 ${
                        passwordStrength <= 25 ? 'text-red-600' :
                        passwordStrength <= 50 ? 'text-orange-600' :
                        passwordStrength <= 75 ? 'text-yellow-600' :
                        'text-green-600'
                      }`}>
                        {getPasswordStrengthText()}
                      </span>
                    </div>
                    
                    <ul className="text-xs text-gray-600 space-y-1 mt-2">
                      <li className="flex items-center">
                        <FiCheckCircle className={`w-3 h-3 mr-1 ${password.length >= 8 ? 'text-green-500' : 'text-gray-300'}`} />
                        Minimal 8 karakter
                      </li>
                      <li className="flex items-center">
                        <FiCheckCircle className={`w-3 h-3 mr-1 ${/[A-Z]/.test(password) ? 'text-green-500' : 'text-gray-300'}`} />
                        Satu huruf besar
                      </li>
                      <li className="flex items-center">
                        <FiCheckCircle className={`w-3 h-3 mr-1 ${/[a-z]/.test(password) ? 'text-green-500' : 'text-gray-300'}`} />
                        Satu huruf kecil
                      </li>
                      <li className="flex items-center">
                        <FiCheckCircle className={`w-3 h-3 mr-1 ${/[0-9]/.test(password) ? 'text-green-500' : 'text-gray-300'}`} />
                        Satu angka
                      </li>
                    </ul>
                  </div>
                )}
                
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                )}
              </div>

              {/* Organization Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Organisasi/Perusahaan
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiBriefcase className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    {...register('organization')}
                    type="text"
                    placeholder="PT. Event Hebat"
                    className={`w-full pl-10 pr-3 py-2 border text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.organization ? 'border-red-500' : touchedFields.organization ? 'border-green-500' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.organization && (
                  <p className="mt-1 text-sm text-red-600">{errors.organization.message}</p>
                )}
              </div>

              {/* Phone Field (Optional) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nomor Telepon <span className="text-gray-400">(Opsional)</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <input
                    {...register('phone')}
                    type="tel"
                    placeholder="0812-3456-7890"
                    className="w-full pl-10 pr-3 py-2 border text-gray-700 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                )}
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    {...register('terms')}
                    type="checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label className="font-medium text-gray-700">
                    Saya menyetujui{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-500">
                      Syarat dan Ketentuan
                    </a>{' '}
                    serta{' '}
                    <a href="#" className="text-blue-600 hover:text-blue-500">
                      Kebijakan Privasi
                    </a>
                  </label>
                  {errors.terms && (
                    <p className="mt-1 text-sm text-red-600">{errors.terms.message}</p>
                  )}
                </div>
              </div>

              {/* Security Badge */}
              <div className="flex items-center justify-center space-x-2 text-xs text-gray-500 bg-gray-50 p-2 rounded-lg">
                <BsShieldCheck className="w-4 h-4 text-green-500" />
                <span>Data Anda dilindungi dengan aman</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-linear-to-r from-gray-600 to-gray-400 text-white py-3 px-4 rounded-lg font-medium hover:from-gray-400 hover:to-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center group"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Mendaftarkan...
                  </div>
                ) : (
                  <div className="flex items-center">
                    Daftar Sekarang
                    <FiArrowRight className="ml-2 group-hover:translate-x-1 transition" />
                  </div>
                )}
              </button>

              {/* Login Link */}
              <p className="text-center text-sm text-gray-600">
                Sudah punya akun?{' '}
                <a href="/login" className="text-blue-600 hover:text-blue-500 font-medium">
                  Masuk
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}