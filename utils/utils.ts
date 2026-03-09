import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function shortenAddress(address: string, chars = 5): string {
  if (address.length <= chars * 2) {
    return address;
  }
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
