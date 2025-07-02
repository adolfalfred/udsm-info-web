'use client'
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import SelectField from "@/components/SelectField";
import Image from "next/image";
import type { Programme } from "@/app/(pages)/types";

type SignUpFormData = {
  regNo: string;
  email: string;
  phone: string;
  password: string;
  repeatPassword: string;
  name: string;
  program: string; // Maps to programmeId in backend
  yearOfStudy: string; // Maps to currentStudyYear in backend
  startYear: string; // New field, maps to startYear in backend
};

const formSteps = [
  // Step 0: Verification Fields
  {
    fields: [
      { name: 'regNo', label: 'Registration Number', placeholder: 'Enter your registration number' },
      { name: 'email', label: 'Email', placeholder: 'Enter your email', type: 'email' },
      { name: 'phone', label: 'Phone Number', placeholder: 'Enter your phone number', type: 'tel' }
    ]
  },
  // Step 1: Account & Personal Details
  {
    fields: [
      { name: 'password', label: 'Password', placeholder: 'Enter your password', type: 'password' },
      { name: 'repeatPassword', label: 'Repeat Password', placeholder: 'Repeat your password', type: 'password' },
      { name: 'name', label: 'Full Name', placeholder: 'Enter your full name' }
    ]
  },
  // Step 2: Academic Details
  {
    fields: [
      { name: 'program', label: 'Program', placeholder: 'Enter your program' },
      { name: 'yearOfStudy', label: 'Current Year of Study', placeholder: 'Enter your current year of study' },
      { name: 'startYear', label: 'Starting Year', placeholder: 'Enter your starting year (e.g., 2020)', type: 'number' }
    ]
  }
];

const SignUpForm = () => {
  const { register, handleSubmit, formState: { errors }, trigger, watch, getValues } = useForm<SignUpFormData>();
  const [currentStep, setCurrentStep] = React.useState(0);
  const [showErrors, setShowErrors] = React.useState(false);
  const [verifiedImageSrc, setVerifiedImageSrc] = React.useState<string | null>(null);
  const [isVerified, setIsVerified] = React.useState(false);
  const [programOptions, setProgramOptions] = React.useState<{ value: string; label: string }[]>([]);
  const router = useRouter();

  const password = watch("password");

  const yearOptions = React.useMemo(() => {
    const years = [];
    for (let year = 2010; year <= 2025; year++) {
      years.push({ value: String(year), label: String(year) });
    }
    return years;
  }, []);

  React.useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const response = await fetch('/api/programme');
        if (response.ok) {
          const data: { data: Programme[] } = await response.json();
          const options = data.data.map((program: Programme) => ({
            value: program.id,
            label: program.name,
          }));
          setProgramOptions(options);
        } else {
          const errorData = await response.text();
          toast.error(`Failed to load programs: ${errorData}`);
        }
      } catch (error) {
        toast.error("An unexpected error occurred while fetching programs.");
        console.error("Error fetching programs:", error);
      }
    };
    fetchPrograms();
  }, []);

  const onSubmit = async (data: SignUpFormData) => {
    if (!isVerified) {
      toast.error("Please complete the verification step first.");
      return;
    }
    try {
      const formData = new FormData();
      formData.append("regNo", data.regNo);
      formData.append("email", data.email);
      formData.append("phone", data.phone);
      formData.append("password", data.password);
      formData.append("name", data.name);
      formData.append("programmeId", data.program); // Assuming 'program' maps to 'programmeId'
      formData.append("currentStudyYear", data.yearOfStudy);
      formData.append("startYear", data.startYear);
      if (verifiedImageSrc) {
        formData.append("image", verifiedImageSrc);
      }

      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const responseData = await response.text();
        console.log('Signup successful:', responseData);
        toast.success('Account created successfully');
        setTimeout(() => {
          router.push('/login');
        }, 1500);
      } else {
        const errorData = await response.text();
        toast.error(`Sign up failed: ${errorData}`);
        console.error('Sign up error:', errorData);
      }
    } catch (error) {
      toast.error('An unexpected error occurred during sign up.');
      console.error('Sign up error:', error);
    }
  };

  const handleFirstStepSubmit = async () => {
    setShowErrors(true);
    const fieldsToValidate = formSteps[0].fields.map(field => field.name) as Array<keyof SignUpFormData>;
    const isValid = await trigger(fieldsToValidate);

    if (isValid) {
      try {
        const verificationData = {
          regNo: getValues("regNo"),
          email: getValues("email"),
          phone: getValues("phone"),
        };

        const response = await fetch('/api/auth/verify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(verificationData),
        });

        console.log('Verification API Full Response Object:', response);

        if (response.ok) {
          const responseData = await response.json(); // Expect JSON response now
          console.log('Verification API Parsed Data:', responseData);
          const imageUrl = responseData.image; // Assuming image is part of JSON response
          console.log('Extracted Image URL:', imageUrl);
          setVerifiedImageSrc(imageUrl);
          setIsVerified(true);
          setCurrentStep(prev => prev + 1);
          setShowErrors(false);
          toast.success("Verification successful! Please complete the remaining details.");
        } else {
          const errorData = await response.text();
          toast.error(`Verification failed: ${errorData}`);
          console.error('Verification error:', errorData);
        }
      } catch (error) {
        toast.error('An unexpected error occurred during verification.');
        console.error('Verification error:', error);
      }
    }
  };

  const nextStep = async () => {
    if (currentStep === 0) {
      await handleFirstStepSubmit();
    } else {
      setShowErrors(true);
      const fields = formSteps[currentStep].fields.map(field => field.name) as Array<keyof SignUpFormData>;
      const isValid = await trigger(fields);
      if (isValid) {
        setCurrentStep(prev => Math.min(prev + 1, formSteps.length - 1));
        setShowErrors(false);
      }
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
    setShowErrors(false);
    if (currentStep === 1) {
      setIsVerified(false); // Reset verification if going back to step 0
      setVerifiedImageSrc(null);
    }
  };

  return (
    <div className="bg-black p-10 text-white flex flex-col min-w-[550px] shadow-2xl shadow-white/60 rounded-xl">
      <div className="flex flex-col">
        <Image 
        src={verifiedImageSrc || "/udsm-logo.png"} 
        alt="Verified Image" 
        width={128}
        height={128}
        className="size-32 mx-auto rounded-full object-cover" />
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
            {formSteps[currentStep].fields.map((field) => {
              if (field.name === 'program') {
                return (
                  <SelectField
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    options={programOptions}
                    registration={register(field.name as keyof SignUpFormData, { required: `${field.label} is required` })}
                    error={showErrors ? errors[field.name as keyof SignUpFormData]?.message : undefined}
                  />
                );
              }

              if (field.name === 'startYear') {
                return (
                  <SelectField
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    options={yearOptions}
                    registration={register(field.name as keyof SignUpFormData, { required: `${field.label} is required` })}
                    error={showErrors ? errors[field.name as keyof SignUpFormData]?.message : undefined}
                  />
                );
              }

              return (
                <FormField
                  key={field.name}
                  label={field.label}
                  placeholder={field.placeholder}
                  type={field.type}
                  {...register(
                    field.name as keyof SignUpFormData,
                    {
                      required: `${field.label} is required`,
                      ...(field.name === 'password' && {
                        minLength: { value: 8, message: 'Password must be at least 8 characters' }
                      }),
                      ...(field.name === 'repeatPassword' && {
                        validate: (value) =>
                          value === password || "Passwords do not match"
                      })
                    }
                  )}
                  error={showErrors ? errors[field.name as keyof SignUpFormData]?.message : undefined}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-4 mt-6">
          {currentStep > 0 && (
            <Button
              type="button"
              onClick={prevStep}
              className="flex-1 bg-slate-700 hover:bg-slate-600"
            >
              Previous
            </Button>
          )}
          {currentStep < formSteps.length - 1 ? (
            <Button
              type="button"
              onClick={nextStep}
              className={`flex-1 ${currentStep === 0 ? '' : ''}`}
            >
              {currentStep === 0 ? "Verify" : "Next"}
            </Button>
          ) : (
            <Button
              type="submit"
              className="flex-1"
            >
              Create
            </Button>
          )}
        </div>
      </form>

      <div className="border border-slate-400 mt-4"></div>
      <div className="flex flex-row justify-between mt-4 text-slate-400">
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