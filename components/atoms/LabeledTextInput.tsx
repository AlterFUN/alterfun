import type { ChangeEventHandler } from 'react';

type LabeledTextInputProps = {
  label: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  error?: string;
  labelClassName?: string;
  inputClassName?: string;
  containerClassName?: string;
};

export function LabeledTextInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  labelClassName = 'text-white text-sm md:text-base',
  inputClassName = 'w-full bg-white p-2 sm:p-3 rounded-md text-black outline-none text-sm sm:text-base focus:ring-2 focus:ring-purple-200 focus:border-purple-500 transition',
  containerClassName = 'flex flex-col gap-1',
}: LabeledTextInputProps) {
  return (
    <div className={containerClassName}>
      <label className={labelClassName}>{label}</label>
      <input
        className={inputClassName}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {error && <p className="mt-1 text-danger">{error}</p>}
    </div>
  );
}
