"use client";
import Image from "next/image";
import {
  AvatarUpload,
  DetailTalentCard,
  EmpowerCreatorsCard,
  Footer,
  MerchandiseCard,
  QuestCard,
} from "@/components";
import { useCallback, useState } from "react";
import Link from "next/link";
import { useFormik } from "formik";
import { registerCreatorInitialValues, registerCreatorSchema } from "@/utils";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [currentStep, setCurrentStep] = useState(1);

  const formik = useFormik({
    initialValues: registerCreatorInitialValues,
    validationSchema: registerCreatorSchema,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        const res = await fetch("/api/creator-applications/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });

        const data = await res.json();
        console.log("Signup response:", data);

        resetForm();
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
      title: "Name",
      formikField: formik.values.currentName,
      handleChange: formik.handleChange("currentName"),
      error: formik.errors.currentName,
      touched: formik.touched.currentName,
    },
    {
      id: 2,
      title: "Username",
      formikField: formik.values.username,
      handleChange: formik.handleChange("username"),
      error: formik.errors.username,
      touched: formik.touched.username,
    },
    {
      id: 3,
      title: "Email",
      formikField: formik.values.email,
      handleChange: formik.handleChange("email"),
      error: formik.errors.email,
      touched: formik.touched.email,
    },
  ];

  const stepTwoFields = [
    {
      id: 1,
      title: "YouTube (Optional)",
      formikField: formik.values.youtube,
      handleChange: formik.handleChange("youtube"),
    },
    {
      id: 2,
      title: "Twitch (Optional)",
      formikField: formik.values.twitch,
      handleChange: formik.handleChange("twitch"),
    },
    {
      id: 3,
      title: "Twitter/X (Optional)",
      formikField: formik.values.twitter,
      handleChange: formik.handleChange("twitter"),
    },
  ];

  const stepThreeFields = [
    {
      id: 1,
      title: "Short Bio",
      formikField: formik.values.shortBio,
      handleChange: formik.handleChange("shortBio"),
      error: formik.errors.shortBio,
      touched: formik.touched.shortBio,
    },
    {
      id: 2,
      title: "Category",
      formikField: formik.values.category,
      handleChange: formik.handleChange("category"),
      error: formik.errors.category,
      touched: formik.touched.category,
    },
  ];

  const handleNextButton = useCallback(
    async (e: any) => {
      if (currentStep === 1) {
        formik.setFieldTouched("email", true);
        formik.setFieldTouched("currentName", true);
        formik.setFieldTouched("username", true);
        const error = await formik.validateForm();
        if (error.email || error.currentName || error.username) {
          return;
        }
        formik.setFieldTouched("shortBio", false);
        formik.setFieldTouched("category", false);
        formik.setFieldTouched("image", false);
      }

      if (currentStep <= 2) {
        e.preventDefault();
        setCurrentStep((prev) => prev + 1);
      }
    },
    [currentStep],
  );

  const canMoveToAnotherButton =
    formik.touched.email &&
    formik.touched.currentName &&
    formik.touched.username &&
    !formik.errors.email &&
    !formik.errors.currentName &&
    !formik.errors.username;

  return (
    <div className="bg-zinc-50 font-sans">
      <section className="min-h-screen bg-wanaloka w-full px-4 sm:px-8 lg:px-12 flex items-center">
        <div className="max-w-xl">
          <p className="font-bold text-sm sm:text-base md:text-lg">
            WANALOKA CH.0: MYSTERIOUS CARGO
          </p>

          <p className="font-dela-gothic-one text-xl sm:text-3xl lg:text-4xl leading-tight mt-1">
            Finish Quest, Get WANALOKA Board Game Free!
          </p>

          <Link href="/quests/1" className="mt-4 inline-block">
            <Image
              src="/images/claim-now.svg"
              className="w-36 sm:w-44 lg:w-52"
              alt="Claim Now"
              width={208}
              height={48}
            />
          </Link>
        </div>
      </section>
      <section
        className="
  min-h-[50vh]
  w-full
  bg-creators
  px-4 py-8
  sm:px-6 sm:py-10
  md:px-10 md:py-12
  lg:px-16 lg:py-16
"
      >
        <div className="flex flex-col gap-y-6 max-w-7xl mx-auto">
          {/* Title */}
          <p
            className="
      text-center
      font-bold
      text-black
      font-dela-gothic-one
      text-lg
      sm:text-xl
      md:text-2xl
      lg:text-3xl
    "
          >
            How AlterFUN Empower Creators
          </p>

          {/* Responsive Grid */}
          <div
            className="
      grid
      grid-cols-1
      sm:grid-cols-2
      lg:grid-cols-3
      gap-4
      sm:gap-5
      md:gap-6
    "
          >
            <EmpowerCreatorsCard
              number="1"
              title="Jadi Bagian Dari Pertumbuhan Creator"
              description="Bantu Creator favoritmu tumbuh dengan menyelesaikan daftar Misi yang tersedia."
            />
            <EmpowerCreatorsCard
              number="2"
              title="Nilai Koin = Kualitas Creator"
              description="Didukung teknologi Web3, AlterFUN menjamin pertumbuhan kualitas Creator secara transparan melalui koin Creator. Semakin banyak Koin terkumpul, semakin tumbuh nilai Creator."
            />
            <EmpowerCreatorsCard
              number="3"
              title="Tukar Koin dengan Koleksi Merch"
              description="AlterFUN berkolaborasi dengan Creator akan menyediakan beragam merch dan kegunaan lainnya yang dapat ditukarkan dengan koin Creator."
            />
          </div>
        </div>
      </section>
      <section
        className="
    relative
    w-full
    min-h-screen
    bg-talents
    px-4 py-8
    sm:px-6 sm:py-10
    md:px-10 md:py-12
    lg:px-12 lg:py-16
    flex
    justify-center
    items-end
    overflow-hidden
  "
      >
        {/* Center character image */}
        <Image
          src="/images/talent.svg"
          alt="talent"
          className="
      absolute
      top-1/2 left-1/2
      -translate-x-1/2 -translate-y-1/2
      w-[200px]
      sm:w-[260px]
      md:w-[320px]
      lg:w-[380px]
      xl:w-[420px]
      h-auto
      pointer-events-none
      select-none
    "
          width={420}
          height={500}
        />

        {/* Shadow image */}
        <Image
          src="/images/shadow.svg"
          alt="shadow"
          className="
      absolute
      bottom-0 left-0
      w-full
      pointer-events-none
      select-none
    "
          width={1440}
          height={200}
        />

        {/* Content */}
        <div
          className="
      relative
      z-10
      flex
      flex-col
      items-center
      gap-y-4
      w-full
      max-w-6xl
    "
        >
          {/* Name */}
          <p
            className="
        font-dela-gothic-one
        text-lg
        sm:text-xl
        md:text-2xl
        lg:text-3xl
        text-center
      "
          >
            Ryuumei Nymphaea
          </p>

          {/* Detail image */}
          <Image
            src="/images/detail_talent.svg"
            alt="details"
            className="
        w-[220px]
        sm:w-[260px]
        md:w-[300px]
        lg:w-[340px]
        h-auto
      "
            width={340}
            height={60}
          />

          {/* Cards grid */}
          <div
            className="
        flex
        justify-center
        gap-4
        sm:gap-6
        md:gap-8
        lg:gap-10
        w-full
      "
          >
            <DetailTalentCard id="1" />
            <DetailTalentCard id="2" />
            <DetailTalentCard id="3" />
          </div>
        </div>
      </section>
      <section className="min-h-screen w-full flex flex-col items-center justify-center gap-4 px-4 py-8 md:py-12 lg:py-16">
        <p className="font-dela-gothic-one text-[16px] sm:text-[18px] md:text-[20px] text-black text-center">
          New Quests Available
        </p>
        <p className="text-[#5C5C5C] text-sm sm:text-base md:text-lg text-center max-w-[500px]">
          Fresh missions just dropped. Jump in and support your favorite
          VTubers.
        </p>
        <Image
          src="/images/long_divider.svg"
          className="my-4 w-full max-w-[300px]"
          alt="Divider"
          width={300}
          height={2}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 md:gap-4 w-full max-w-[1200px]">
          <QuestCard id="1" />
          <QuestCard id="2" />
          <QuestCard id="3" />
          <QuestCard id="4" />
        </div>
      </section>
      <section className="min-h-[80vh] w-full bg-learn-more flex flex-col items-center md:items-end justify-center p-4 sm:p-8 lg:p-12 gap-6 md:gap-12">
        {/* Logo */}
        <Image src="/images/logo_big.svg" alt="Logo" width={300} height={80} />

        {/* Text and Button */}
        <div className="flex flex-col gap-2 sm:gap-4 items-center md:items-start text-center md:text-left">
          <p className="font-bold text-lg sm:text-xl md:text-2xl">
            Kenalan lebih lanjut
          </p>
          <Link href="/about-us" className="cursor-pointer">
            <Image src="/images/cek_button.svg" alt="Cek Button" width={160} height={48} />
          </Link>
        </div>
      </section>
      <section className="px-4 sm:px-8 md:px-16 lg:px-20 py-8 sm:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between w-full mb-2 gap-2 sm:gap-0">
          <p className="font-dela-gothic-one text-lg sm:text-xl md:text-2xl text-black text-center sm:text-left">
            Tukar Sebelum Kehabisan
          </p>
          <Link href="/merchandise" className="font-bold text-sm sm:text-[14px] text-[#A3A3A3] hover:text-[#844DFF] transition-colors">
            View All
          </Link>
        </div>

        {/* Divider */}
        <Image
          src="/images/long_divider.svg"
          className="my-4 w-full max-w-[300px] mx-auto sm:mx-0"
          alt="Divider"
          width={300}
          height={2}
        />

        {/* Merchandise Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-4 gap-10 mt-8">
          <MerchandiseCard id="1" />
          <MerchandiseCard id="2" />
          <MerchandiseCard id="3" />
          <MerchandiseCard id="4" />
        </div>
      </section>
      <section className="px-4 sm:px-8 md:px-16 lg:px-20 py-8 sm:py-12 flex flex-col items-center gap-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-2 sm:gap-4 text-center">
          <p className="font-dela-gothic-one text-black text-lg sm:text-xl md:text-2xl lg:text-3xl">
            Frequently Asked Questions
          </p>
          <p className="text-[#5C5C5C] text-sm sm:text-base md:text-lg max-w-[500px]">
            Lorem Ipsum dummy text
          </p>
          <Image
            src="/images/medium_divider.svg"
            className="my-2 w-full max-w-[200px]"
            alt="Divider"
            width={200}
            height={2}
          />
        </div>

        {/* FAQ List */}
        <div className="w-full max-w-[846px] flex flex-col gap-4">
          {[
            {
              question: "How are VTubers and creators vetted on the platform",
              answer:
                "We have a rigorous certification process for AlterFUN creators. This includes verifying their identity, reviewing their content history, assessing their community engagement, and ensuring they meet our platform guidelines and standards for quality and authenticity.",
            },
            {
              question: "What tangible benefits do token holders receive?",
              answer:
                "Coin holders receive governance rights, staking rewards, and access to exclusive platform features and early releases.",
            },
            {
              question: "Is AlterFUN built on blockchain technology?",
              answer:
                "Yes, AlterFUN is built on Solana blockchain technology, ensuring transparent and secure transactions for all creator coins and merchandise.",
            },
          ].map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={index} className="w-full">
                {/* Question */}
                <div
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className={`${isOpen ? "bg-[#F7F7F7] rounded-t-[10px]" : "rounded-[10px] border border-[1px]"} cursor-pointer w-full py-4 px-4 flex items-center gap-3 select-none transition-all duration-300`}
                >
                  <Image
                    src={isOpen ? "/images/subtract.svg" : "/images/add.svg"}
                    className="transition-transform duration-300 flex-shrink-0"
                    alt={isOpen ? "Collapse" : "Expand"}
                    width={24}
                    height={24}
                  />
                  <p className={`font-bold text-sm sm:text-base md:text-lg ${isOpen ? "text-black" : "text-[#844DFF]"}`}>
                    {faq.question}
                  </p>
                </div>

                {/* Answer with smooth animation */}
                <div
                  className="overflow-hidden transition-all duration-300 ease-in-out"
                  style={{
                    display: "grid",
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    transition: "grid-template-rows 300ms ease-in-out",
                  }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="px-4 pb-4 pt-1 flex items-start gap-3 bg-[#F7F7F7] rounded-b-[10px]">
                      <Image src="/images/add.svg" className="invisible flex-shrink-0" alt="" width={24} height={24} />
                      <p className="text-[14px] sm:text-sm md:text-base text-[#5C5C5C]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="w-full bg-gradient-to-b from-[#2D0A6E] to-[#4A1D96] py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
          {/* Left — Illustration */}
          <div className="w-full md:w-1/2 flex-shrink-0">
            <Image
              src="/images/footer_bg.svg"
              alt="Creator Illustration"
              className="w-full h-auto rounded-2xl"
              width={600}
              height={400}
            />
          </div>

          {/* Right — Creator Card */}
          <div className="w-full md:w-1/2 footer-creator border border-[#844DFF] p-4 sm:p-6 md:p-8 rounded-[20px] flex flex-col gap-4">
            {/* Header */}
            <p className="font-dela-gothic-one text-[18px] sm:text-xl md:text-2xl text-white">
              Join as Creator
            </p>
            <p className="text-[14px] sm:text-sm text-[#D1D1D1]">
              Launch quests, engage your community, and reward your fans.
            </p>
            <Image
              src="/images/small_divider.svg"
              className="my-2 w-full"
              alt="Divider"
              width={500}
              height={2}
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
                    <Image src="/images/check_box.svg" alt="Completed" width={20} height={20} />
                  ) : (
                    <div
                      className={`rounded-full h-[20px] w-[20px] flex justify-center items-center ${
                        currentStep === step ? "bg-[#844DFF]" : "bg-white"
                      }`}
                    >
                      <p
                        className={`text-[12px] font-bold ${
                          currentStep === step ? "text-white" : "text-[#5C5C5C]"
                        }`}
                      >
                        {step}
                      </p>
                    </div>
                  )}
                  <p className="text-[14px] sm:text-sm text-white">
                    {step === 1
                      ? "Contact Info"
                      : step === 2
                        ? "Channel"
                        : "Profile"}
                  </p>
                  {step !== 3 && (
                    <Image src="/images/arrow_right.svg" alt="Arrow" width={16} height={16} />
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
                    <div key={field.id} className="flex flex-col gap-1">
                      <label className="text-white text-sm md:text-base">
                        {field.title}
                      </label>
                      <input
                        className="w-full bg-white p-2 sm:p-3 rounded-md text-black outline-none"
                        type="text"
                        placeholder={`Input ${field.title.toLowerCase()}`}
                        value={field.formikField}
                        onChange={field.handleChange}
                      />
                      {field.touched && field.error && (
                        <p className="mt-1 text-[#FB3748]">{field.error}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {currentStep === 2 && (
                <div className="flex flex-col gap-3">
                  {stepTwoFields.map((field) => (
                    <div key={field.id} className="flex flex-col gap-1">
                      <label className="text-white text-sm md:text-base">
                        {field.title}
                      </label>
                      <input
                        className="w-full bg-white p-2 sm:p-3 rounded-md text-black outline-none"
                        type="text"
                        placeholder={`Input ${field.title.toLowerCase()}`}
                        value={field.formikField}
                        onChange={field.handleChange}
                      />
                    </div>
                  ))}
                </div>
              )}

              {currentStep === 3 && (
                <div className="flex flex-col gap-4">
                  {/* Avatar Upload */}
                  <AvatarUpload />

                  {/* Bio & Category */}
                  {stepThreeFields.map((field) => (
                    <div key={field.id} className="flex flex-col gap-1">
                      <label className="text-white text-sm md:text-base">
                        {field.title}
                      </label>
                      <input
                        className="w-full bg-white p-2 sm:p-3 rounded-md text-black outline-none"
                        type="text"
                        placeholder={`Input ${field.title.toLowerCase()}`}
                        value={field.formikField}
                        onChange={field.handleChange}
                      />
                      {field.touched && field.error && (
                        <p className="mt-1 text-[#FB3748]">{field.error}</p>
                      )}
                    </div>
                  ))}

                  {/* Terms Checkbox */}
                  <div className="flex items-start gap-2">
                    <input
                      checked={formik.values.termsAndConditions}
                      onChange={formik.handleChange("termsAndConditions")}
                      type="checkbox"
                      className="w-5 h-5 rounded-md accent-[#844DFF]"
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
                          <p className="mt-1 text-[#FB3748] text-[14px]">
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
                  type={currentStep === 3 ? "submit" : "button"}
                  className="cursor-pointer"
                  onClick={handleNextButton}
                >
                  <Image src="/images/next_button.svg" alt="Next" width={200} height={48} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
