export function FormInput({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="block text-sm sm:text-[14px] font-medium text-black mb-1 sm:mb-2">
        {label}
      </label>

      <input
        placeholder={placeholder}
        className="
          w-full
          rounded-xl
          border border-gray-300
          bg-white/70
          px-3 sm:px-4
          py-2.5 sm:py-3
          outline-none
          focus:border-purple-500
          focus:ring-2
          focus:ring-purple-200
          transition
          text-black
        "
      />
    </div>
  );
}
