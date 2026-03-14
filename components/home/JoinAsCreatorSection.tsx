'use client';
import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { useCallback, useState } from 'react';
import { useFormik } from 'formik';
import { registerCreatorInitialValues, registerCreatorSchema } from '@/utils';
import { AvatarUpload } from '@/components/molecules';
import { LabeledTextInput } from '@/components/atoms';

export function JoinAsCreatorSection() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmittedModalOpen, setIsSubmittedModalOpen] = useState(false);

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
        setCurrentStep(1);
        setIsSubmittedModalOpen(true);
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
      title: 'Name',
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
      title: 'Short Bio',
      formikField: formik.values.shortBio,
      handleChange: formik.handleChange('shortBio'),
      error: formik.errors.shortBio,
      touched: formik.touched.shortBio,
    },
    {
      id: 2,
      title: 'Category',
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

  const canMoveToAnotherButton =
    formik.touched.email &&
    formik.touched.currentName &&
    formik.touched.username &&
    !formik.errors.email &&
    !formik.errors.currentName &&
    !formik.errors.username;

  return (
    <section className="w-full bg-footer py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
        {/* Left — Illustration */}
        <div className=" md:w-1/2 shrink-0">
          {/* should image with jirah  */}
        </div>

        {/* Right — Creator Card */}
        <div className="w-full md:w-1/2 footer-creator border border-brand p-4 sm:p-6 md:p-8 rounded-[20px] flex flex-col gap-4">
          {/* Header */}
          <h2 className="font-dela-gothic-one text-[18px] sm:text-xl md:text-2xl text-white">
            Join as Creator
          </h2>
          <p className="text-[14px] sm:text-sm text-muted-lighter text-white">
            Launch quests, engage your community, and reward your fans.
          </p>
          <Image
            src="/images/small_divider.svg"
            className="my-2 w-full"
            alt="Divider"
            width={500}
            height={2}
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />

          {/* Steps */}
          <div className="flex items-center gap-4 sm:gap-2 mt-2 w-full">
            {[1, 2, 3].map((step) => (
              <div
                onClick={() => {
                  if (canMoveToAnotherButton) setCurrentStep(step);
                }}
                key={step}
                className="flex items-center gap-2 cursor-pointer"
              >
                {currentStep > step ? (
                  <Image
                    src="/images/check_box.svg"
                    alt="Completed"
                    width={20}
                    height={20}
                    loading="lazy"
                    quality={80}
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
                  />
                ) : (
                  <div
                    className={`rounded-full h-5 w-5 flex justify-center items-center ${
                      currentStep === step ? 'bg-brand' : 'bg-white'
                    }`}
                  >
                    <p
                      className={`text-[12px] font-bold ${
                        currentStep === step ? 'text-white' : 'text-muted'
                      }`}
                    >
                      {step}
                    </p>
                  </div>
                )}
                <p className="text-ellipsis w-24 sm:text-sm text-white hidden md:inline-block">
                  {step === 1
                    ? 'Contact Info'
                    : step === 2
                      ? 'Channel'
                      : 'Profile'}
                </p>
                {step !== 3 && (
                  <Image
                    src="/images/arrow_right.svg"
                    alt="Arrow"
                    width={16}
                    height={16}
                    loading="lazy"
                    quality={80}
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Form */}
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
                    placeholder={`Input ${field.title.toLowerCase()}`}
                    value={field.formikField}
                    onChange={field.handleChange}
                    error={field.touched ? field.error : undefined}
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
                    placeholder={`Input ${field.title.toLowerCase()}`}
                    value={field.formikField}
                    onChange={field.handleChange}
                  />
                ))}
              </div>
            )}

            {currentStep === 3 && (
              <div className="flex flex-col gap-4">
                {/* Avatar Upload */}
                <AvatarUpload />

                {/* Bio & Category */}
                {stepThreeFields.map((field) => (
                  <LabeledTextInput
                    key={field.id}
                    label={field.title}
                    placeholder={`Input ${field.title.toLowerCase()}`}
                    value={field.formikField}
                    onChange={field.handleChange}
                    error={field.touched ? field.error : undefined}
                    inputClassName="w-full bg-white p-2 sm:p-3 rounded-md text-black outline-none text-sm"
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
                    <p className="text-white text-xs sm:text-sm">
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

            {/* Next Button */}
            <div className="flex justify-center mt-6 sm:mt-8">
              <button
                type={currentStep === 3 ? 'submit' : 'button'}
                className="cursor-pointer"
                onClick={handleNextButton}
              >
                <Image
                  src="/images/next_button.svg"
                  alt="Next"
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
        </div>
      </div>

      {isSubmittedModalOpen && (
        <div className="fixed inset-0 z-20 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close success modal"
            className="absolute inset-0 bg-black/60"
            onClick={() => setIsSubmittedModalOpen(false)}
          />

          <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl">
            <h3 className="font-dela-gothic-one text-lg text-black">
              Your form already sent
            </h3>
            <p className="mt-2 text-sm text-muted">
              Thank you for applying. We will review your submission soon.
            </p>

            <button
              type="button"
              className="mt-6 rounded-xl bg-brand px-5 py-2 text-sm font-bold text-white transition hover:bg-brand-hover"
              onClick={() => setIsSubmittedModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
