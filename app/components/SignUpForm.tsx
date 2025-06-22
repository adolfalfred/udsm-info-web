'use client'
import Button from "@/app/components/Button";
import FormField from "@/app/components/FormField";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type SignUpFormData = {
  regNo: string;
  email: string;
  phone: string;
  name: string;
  program: string;
  college: string;
  yearOfStudy: string;
};

const formSteps = [
  {
    fields: [
      { name: 'regNo', label: 'Registration Number', placeholder: 'Enter your registration number' },
      { name: 'email', label: 'Email', placeholder: 'Enter your email', type: 'email' }
    ]
  },
  {
    fields: [
      { name: 'phone', label: 'Phone Number', placeholder: 'Enter your phone number', type: 'tel' },
      { name: 'name', label: 'Full Name', placeholder: 'Enter your full name' }
    ]
  },
  {
    fields: [
      { name: 'program', label: 'Program', placeholder: 'Enter your program' },
      { name: 'college', label: 'College', placeholder: 'Enter your college name' }
    ]
  },
  {
    fields: [
      { name: 'yearOfStudy', label: 'Year of Study', placeholder: 'Enter your year of study' }
    ]
  }
];

const SignUpForm = () => {
  const { register, handleSubmit, formState: { errors }, trigger, getValues } = useForm<SignUpFormData>();
  const [currentStep, setCurrentStep] = React.useState(0);
  const [showErrors, setShowErrors] = React.useState(false);
  const router = useRouter();

  const onSubmit = async (data: SignUpFormData) => {
    try {
      // Backend integration will be added here
      console.log('Form submitted:', data);
      toast.success('Account created successfully');
      setTimeout(() => {
        router.push('/login');
      }, 1500);
    } catch (error) {
      toast.error('Sign up error');
      console.error('Sign up error:', error);
    }
  };

  const nextStep = async () => {
    setShowErrors(true);
    const fields = formSteps[currentStep].fields.map(field => field.name);
    const isValid = await trigger(fields as any);
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, formSteps.length - 1));
      setShowErrors(false);
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
    setShowErrors(false);
  };

  return (
    <div className="bg-black p-10 text-white flex flex-col min-w-[550px] shadow-2xl shadow-white/60 rounded-xl">
      <div className="flex flex-col">
        <img src="udsm-logo.png" alt="" className="size-32 mx-auto" />
        <h3 className="text-center mt-4 text-2xl font-bold capitalize text-[#0864AF]">
          Create Account
        </h3>
        <p className="text-center text-slate-400 mt-2">
          Step {currentStep + 1} of {formSteps.length}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {formSteps[currentStep].fields.map((field) => (
              <FormField
                key={field.name}
                label={field.label}
                placeholder={field.placeholder}
                type={field.type}
                {...register(field.name as keyof SignUpFormData, { required: `${field.label} is required` })}
                error={showErrors ? errors[field.name as keyof SignUpFormData]?.message : undefined}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-4 mt-6">
          {currentStep > 0 && (
            <Button
              placeholder="Previous"
              type="button"
              onClick={prevStep}
              className="flex-1 bg-slate-700 hover:bg-slate-600"
            />
          )}
          {currentStep < formSteps.length - 1 ? (
            <Button
              placeholder="Next"
              type="button"
              onClick={nextStep}
              className={`flex-1 ${currentStep === 0 ? '' : ''}`}
            />
          ) : (
            <Button
              placeholder="Create"
              type="submit"
              className="flex-1"
              onClick={() => setShowErrors(true)}
            />
          )}
        </div>
      </form>

      <div className="border border-slate-400 mt-4"></div>
      <div className="flex flex-row justify-center mt-4 text-slate-400">
        <p>
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpForm; 