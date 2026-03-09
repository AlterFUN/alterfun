import Image from "next/image";

export const Footer = () => {
  return (
    <footer className="w-full bg-footer p-4 sm:p-8 md:p-16 flex flex-col gap-8">
      {/* Top Section */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-8">
        {/* Location & Contact */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <p className="text-[#D1D1D1] text-xs sm:text-sm">Our Location</p>
            <p className="text-white text-sm sm:text-base">
              Jakarta, Indonesia
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[#D1D1D1] text-xs sm:text-sm">Contact</p>
            <p className="text-white text-sm sm:text-base">
              contact.alterfun@gmail.com
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-[#D1D1D1] text-xs sm:text-sm">Links</p>
            <a className="text-white text-sm sm:text-base">Home</a>
            <a className="text-white text-sm sm:text-base">Creators</a>
            <a className="text-white text-sm sm:text-base">About Us</a>
            <a className="text-white text-sm sm:text-base">Whitepaper</a>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-[#D1D1D1] text-xs sm:text-sm">Social Media</p>
            <a className="text-white text-sm sm:text-base">Instagram</a>
            <a className="text-white text-sm sm:text-base">Facebook</a>
            <a className="text-white text-sm sm:text-base">X</a>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-[#D1D1D1] text-xs sm:text-sm">Others</p>
            <a className="text-white text-sm sm:text-base">Privacy Policy</a>
            <a className="text-white text-sm sm:text-base">Terms of Service</a>
            <a className="text-white text-sm sm:text-base">
              Gabung Sebagai Creator
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col items-center gap-4 w-full">
        <Image
          src="/images/logo_huge.svg"
          className="w-full"
          alt="AlterFun Logo"
          width={1200}
          height={100}
        />
        <Image
          src="/images/divider_footer.svg"
          className="w-full"
          alt="Divider"
          width={1200}
          height={2}
        />
        <div className="flex flex-col sm:flex-row justify-between w-full text-center sm:text-left mt-2 gap-2 sm:gap-0">
          <p className="text-sm sm:text-base text-white">© 2025 AlterFun.</p>
          <p className="text-sm sm:text-base text-white">
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
