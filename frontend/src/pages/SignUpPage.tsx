import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { signUpSchema, type SignUpFormValues } from '../lib/validations/auth';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { supabase } from '../lib/supabase';
import { Logo } from '../components/shared/Logo';

const Requirement = ({ met, text }: { met: boolean; text: string }) => (
  <div className="flex items-center gap-2">
    <div
      className={`flex h-[11.67px] w-[11.67px] items-center justify-center rounded-full border ${
        met
          ? 'border-[#004E32] border-[#004E32] text-[#004E32]'
          : 'border-[#737685] bg-transparent text-transparent'
      }`}
    >
      <Check size={8} strokeWidth={3} />
    </div>
    <span className="text-[11px] leading-[16px] text-text-secondary">
      {text}
    </span>
  </div>
);


export default function SignUpPage() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      jobTitle: '',
      email: '',
      password: '',
      confirmPassword: '',
   
    },
  });

  const passwordValue = watch('password', '');
 
  const hasMinLength = passwordValue.length >= 8;
  const hasUppercase = /[A-Z]/.test(passwordValue);
  const hasLowercase = /[a-z]/.test(passwordValue);
  const hasNumber = /[0-9]/.test(passwordValue);
  const hasMixedCaseAndNumber = hasUppercase && hasLowercase && hasNumber;
  const hasSpecialChar = /[^A-Za-z0-9]/.test(passwordValue);

async function onSubmit(values: SignUpFormValues) {
  setServerError(null);

  const { error } = await supabase.auth.signUp({
    email: values.email,
    password: values.password,
    options: {
      data: {
        name: values.name,
        jobTitle: values.jobTitle,
      },
    },
  });

  if (error) {
    setServerError(error.message);
    return;
  }
  navigate('/login');
}

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-subtle py-10">
      
      {/* Logo positioned top-left */}
      <div className="absolute top-6 left-6 z-10 sm:top-10 sm:left-10">
        <Logo size="md" />
      </div>

      {/* Card Container */}
      <Card className="w-full max-w-[576px] rounded-[8px] border-0 bg-[#FAFAFA] p-12 shadow-[0px_24px_48px_rgba(4,27,60,0.06)] mx-4">
        
        <div className="flex flex-col items-center pb-10 text-center">
          <h1 className="text-[30px] leading-[36px] font-semibold tracking-[-0.4px] text-[#001848]">
            Create your workspace
          </h1>
          <p className="mt-2 text-[14px] leading-[20px] text-[#4F5F7B]">
            Join the editorial approach to task management.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
          <Input
            label="Name"
            placeholder="Enter your full name"
            hint="3-50 characters, letters only."
            error={errors.name?.message}
            {...register('name')}
          />

          <Input
            label="Email"
            type="email"
            placeholder="yourname@company.com"
            error={errors.email?.message}
            {...register('email')}
          />

          <Input
            label="Job Title (Optional)"
            placeholder="e.g. Project Manager"
            error={errors.jobTitle?.message}
            {...register('jobTitle')}
          />

          <div className="flex flex-row gap-4">
            <div className="flex-1">
              <Input
                label="Password"
                type="password"
                placeholder="Password"
                error={errors.password?.message}
                {...register('password')}
              />
            </div>
            <div className="flex-1">
              <Input
                label="Confirm Password"
                type="password"
                placeholder="Repeat your password"
                error={errors.confirmPassword?.message}
                {...register('confirmPassword')}
              />
            </div>
          </div>

          <div className="flex flex-col gap-[7.5px] rounded-[8px] bg-[#E8EDFF] p-4">
            <Requirement met={hasMinLength} text="At least 8 characters" />
            <Requirement met={hasMixedCaseAndNumber} text="One uppercase, lowercase, and digit" />
            <Requirement met={hasSpecialChar} text="One special character" />
          </div>

          {serverError && (
            <div className="rounded-md bg-error-light p-3 text-sm text-error-dark">
              {serverError}
            </div>
          )}

          <Button
            type="submit"
            isLoading={isSubmitting}
            className="h-12 w-full rounded-[8px] bg-gradient-to-r from-[#003D9B] to-[#0052CC] text-[16px] font-bold text-[#FAFAFA] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
          >
            Create Account
          </Button>
        </form>

        <div className="mt-8 flex items-center justify-center gap-[3.99px]">
          <span className="text-[14px] leading-[20px] text-[#4F5F7B]">
            Already have an account?
          </span>
          <Link
            to="/login"
            className="text-[14px] leading-[20px] font-semibold text-[#001848] hover:underline"
          >
            Log in
          </Link>
        </div>
      </Card>
    </div>
  );
}