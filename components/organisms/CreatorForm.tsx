'use client';

import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { useCallback, useState } from 'react';
import { useFormik } from 'formik';
import { registerCreatorInitialValues, registerCreatorSchema } from '@/utils';
import { AvatarUpload } from '@/components/molecules';
import { LabeledTextInput } from '@/components/atoms';

type CreatorFormProps = {
  variant?: 'dark' | 'light';
  onSuccess?: () => void;
  textLeft?: boolean;
};

export function CreatorForm({
  variant = 'dark',
  onSuccess,
  textLeft = false,
}: CreatorFormProps) {
  const isDark = variant === 'dark';
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const formik = useFormik({
    initialValues: registerCreatorInitialValues,
    validationSchema: registerCreatorSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        const res = await fetch('/api/creator-applications/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });

        const data = await res.json();
        console.log('Signup response:', data);

        resetForm();
        setIsSubmitted(true);

        return data;
      } catch (err) {
        console.error(err);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const stepOneFields = [
    {
      id: 1,
      title: 'Nama',
      formikField: formik.values.currentName,
      handleChange: formik.handleChange('currentName'),
      error: formik.errors.currentName,
      touched: formik.touched.currentName,
    },
    {
      id: 2,
      title: 'Username',
      formikField: formik.values.username,
      handleChange: formik.handleChange('username'),
      error: formik.errors.username,
      touched: formik.touched.username,
    },
    {
      id: 3,
      title: 'Email',
      formikField: formik.values.email,
      handleChange: formik.handleChange('email'),
      error: formik.errors.email,
      touched: formik.touched.email,
    },
  ];

  const stepTwoFields = [
    {
      id: 1,
      title: 'YouTube (Optional)',
      formikField: formik.values.youtube,
      handleChange: formik.handleChange('youtube'),
    },
    {
      id: 2,
      title: 'Twitch (Optional)',
      formikField: formik.values.twitch,
      handleChange: formik.handleChange('twitch'),
    },
    {
      id: 3,
      title: 'Twitter/X (Optional)',
      formikField: formik.values.twitter,
      handleChange: formik.handleChange('twitter'),
    },
  ];

  const stepThreeFields = [
    {
      id: 1,
      title: 'Bio Pendek',
      formikField: formik.values.shortBio,
      handleChange: formik.handleChange('shortBio'),
      error: formik.errors.shortBio,
      touched: formik.touched.shortBio,
    },
    {
      id: 2,
      title: 'Kategori',
      formikField: formik.values.category,
      handleChange: formik.handleChange('category'),
      error: formik.errors.category,
      touched: formik.touched.category,
    },
  ];

  const handleNextButton = useCallback(
    async (e: React.MouseEvent<HTMLButtonElement>) => {
      if (currentStep === 1) {
        formik.setFieldTouched('email', true);
        formik.setFieldTouched('currentName', true);
        formik.setFieldTouched('username', true);
        const error = await formik.validateForm();
        if (error.email || error.currentName || error.username) {
          return;
        }
        formik.setFieldTouched('shortBio', false);
        formik.setFieldTouched('category', false);
        formik.setFieldTouched('image', false);
      }

      if (currentStep <= 2) {
        e.preventDefault();
        setCurrentStep((prev) => prev + 1);
      }
    },
    [currentStep, formik],
  );

  const handleClose = useCallback(() => {
    setIsSubmitted(false);
    setCurrentStep(1);
    if (onSuccess) {
      onSuccess();
    }
  }, [onSuccess]);

  const canMoveToAnotherButton =
    formik.touched.email &&
    formik.touched.currentName &&
    formik.touched.username &&
    !formik.errors.email &&
    !formik.errors.currentName &&
    !formik.errors.username;

  const labelClass = isDark
    ? 'text-white text-sm md:text-base'
    : 'text-black text-sm md:text-base font-medium';

  const inputClass = isDark
    ? 'w-full bg-white p-2 sm:p-3 rounded-md text-black outline-none text-sm sm:text-base focus:ring-2 focus:ring-purple-200 focus:border-purple-500 transition bg-red-500'
    : 'w-full rounded-xl border border-gray-300 bg-white/70 px-3 sm:px-4 py-2.5 sm:py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition text-black';

  const stepLabels = ['Contact Info', 'Channel', 'Profile'];

  return (
    <>
      {/* Header */}
      <h2
        className={`font-dela-gothic-one text-[18px] sm:text-xl md:text-2xl ${textLeft ? 'text-left' : 'text-center'} ${isDark ? 'text-white' : 'text-black'}`}
      >
        Gabung Sebagai Creator
      </h2>
      <p
        className={`text-[13px] sm:text-[14px] ${textLeft ? 'text-left' : 'text-center'} md:mt-1 ${isDark ? 'text-white/70' : 'text-muted mb-2'}`}
      >
        Dapatkan dukungan modal, produksi merchandise, dan jaringan industri.
      </p>

      {isDark && (
        <Image
          src="/images/small_divider.svg"
          className="my-2 w-full"
          alt="Divider"
          width={500}
          height={2}
          loading="lazy"
          quality={80}
        />
      )}

      {/* Steps */}
      <div
        className={`flex items-center gap-4 sm:gap-2 w-full ${!isDark ? 'justify-center' : ''}`}
      >
        {[1, 2, 3].map((step) => (
          <div
            onClick={() => {
              if (!isSubmitted && canMoveToAnotherButton) setCurrentStep(step);
            }}
            key={step}
            className="flex items-center gap-2 cursor-pointer"
          >
            {currentStep > step || isSubmitted ? (
              <Image
                src="/images/check_box.svg"
                alt="Completed"
                width={20}
                height={20}
                loading="lazy"
                quality={80}
              />
            ) : (
              <div
                className={`rounded-full w-5 h-5 min-w-5 min-h-5 shrink-0 flex items-center justify-center ${
                  currentStep === step
                    ? 'bg-accent'
                    : isDark
                      ? 'bg-white'
                      : 'bg-brand'
                }`}
              >
                <span
                  className={`text-[11px] font-bold leading-none block ${
                    currentStep === step
                      ? 'text-white'
                      : isDark
                        ? 'text-muted'
                        : 'text-white'
                  }`}
                >
                  {step}
                </span>
              </div>
            )}
            <p
              className={`text-ellipsis w-24 sm:text-sm hidden md:inline-block ${isDark ? 'text-white' : 'text-black'}`}
            >
              {stepLabels[step - 1]}
            </p>
            {step !== 3 && (
              <Image
                src="/images/arrow_right.svg"
                alt="Arrow"
                width={16}
                height={16}
                loading="lazy"
                quality={80}
              />
            )}
          </div>
        ))}
      </div>

      {/* Success State — shown inline after submission */}
      {isSubmitted ? (
        <div className="w-full mt-6 flex flex-col items-center gap-4 py-8">
          <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h3
            className={`font-dela-gothic-one text-lg ${isDark ? 'text-white' : 'text-black'}`}
          >
            Pengajuan Diterima
          </h3>
          <p
            className={`text-sm text-center ${isDark ? 'text-white/70' : 'text-muted'}`}
          >
            Terima kasih telah mendaftar. Kami akan meninjau pengajuanmu segera.
          </p>

          <div className="flex justify-center mt-4">
            <button
              type="button"
              className="cursor-pointer"
              onClick={handleClose}
            >
              <Image
                src="/images/next_button.svg"
                alt="Selesai"
                width={isDark ? 400 : 200}
                height={isDark ? 88 : 48}
                loading="lazy"
                quality={80}
                placeholder="blur"
                blurDataURL={shimmerBlur}
              />
            </button>
          </div>
        </div>
      ) : (
        /* Form Steps */
        <form
          onSubmit={formik.handleSubmit}
          className="w-full mt-4 flex flex-col gap-4"
        >
          {currentStep === 1 && (
            <div className="flex flex-col gap-3">
              {stepOneFields.map((field) => (
                <LabeledTextInput
                  key={field.id}
                  label={field.title}
                  placeholder={`Masukkan ${field.title.toLowerCase()}`}
                  value={field.formikField}
                  onChange={field.handleChange}
                  error={field.touched ? field.error : undefined}
                  labelClassName={labelClass}
                  inputClassName={inputClass}
                />
              ))}
            </div>
          )}

          {currentStep === 2 && (
            <div className="flex flex-col gap-3">
              {stepTwoFields.map((field) => (
                <LabeledTextInput
                  key={field.id}
                  label={field.title}
                  placeholder={`Masukkan ${field.title.toLowerCase()}`}
                  value={field.formikField}
                  onChange={field.handleChange}
                  labelClassName={labelClass}
                  inputClassName={inputClass}
                />
              ))}
            </div>
          )}

          {currentStep === 3 && (
            <div className="flex flex-col gap-4">
              {/* Avatar Upload */}
              <AvatarUpload variant={variant} />

              {/* Bio & Category */}
              {stepThreeFields.map((field) => (
                <LabeledTextInput
                  key={field.id}
                  label={field.title}
                  placeholder={`Masukkan ${field.title.toLowerCase()}`}
                  value={field.formikField}
                  onChange={field.handleChange}
                  error={field.touched ? field.error : undefined}
                  labelClassName={labelClass}
                  inputClassName={inputClass}
                />
              ))}

              {/* Terms Checkbox */}
              <div className="flex items-start gap-2">
                <input
                  checked={formik.values.termsAndConditions}
                  onChange={formik.handleChange('termsAndConditions')}
                  type="checkbox"
                  className="w-5 h-5 rounded-md accent-brand"
                />
                <div className="flex flex-col gap-y-1">
                  <p
                    className={`text-xs sm:text-sm ${isDark ? 'text-white' : 'text-black'}`}
                  >
                    I have read and agree to the Alterfun Creator
                    <br />
                    <span className="underline cursor-pointer">
                      Terms of Service.
                    </span>
                  </p>
                  {formik.touched.termsAndConditions &&
                    formik.errors.termsAndConditions && (
                      <p className="mt-1 text-danger text-[14px]">
                        {formik.errors.termsAndConditions}
                      </p>
                    )}
                </div>
              </div>
            </div>
          )}

          {/* Next / Submit Button */}
          <div className="flex justify-center mt-6 sm:mt-8">
            <button
              type={currentStep === 3 ? 'submit' : 'button'}
              className="cursor-pointer"
              onClick={handleNextButton}
            >
              <Image
                src="/images/next_button.svg"
                alt={currentStep === 3 ? 'Ajukan Permohonan' : 'Selanjutnya'}
                width={400}
                height={88}
                loading="lazy"
                quality={80}
                placeholder="blur"
                blurDataURL={shimmerBlur}
              />
            </button>
          </div>
        </form>
      )}
    </>
  );
}
