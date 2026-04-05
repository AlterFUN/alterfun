import * as Yup from "yup";

const FILE_SIZE = 2 * 1024 * 1024; // 2MB
const SUPPORTED_FORMATS = ["image/jpg", "image/jpeg", "image/png"];

export const registerCreatorSchema = Yup.object({
  currentName: Yup.string()
    .required("Name is required")
    .trim("Cannot be empty")
    .min(1, "Cannot be empty"),
  username: Yup.string()
    .required("Username is required")
    .trim("Cannot be empty")
    .min(1, "Cannot be empty"),
  email: Yup.string()
    .email("Invalid email")
    .required("Email is required")
    .min(1, "Cannot be empty"),
  youtube: Yup.string().optional(),
  twitch: Yup.string().optional(),
  twitter: Yup.string().optional(),
  shortBio: Yup.string()
    .required("Short bio is required")
    .trim("Cannot be empty")
    .min(1, "Cannot be empty"),
  category: Yup.string()
    .required("Category is required")
    .trim("Cannot be empty")
    .min(1, "Cannot be empty"),
  termsAndConditions: Yup.boolean()
    .oneOf([true], "Please agree on the terms and conditions")
    .required("Please agree on the terms and conditions"),
  image: Yup.mixed<File>()
    .nullable()
    .optional()
    .test(
      "fileSize",
      "File too large",
      (value) => !value || value.size <= FILE_SIZE,
    )
    .test(
      "fileFormat",
      "Unsupported Format",
      (value) => !value || SUPPORTED_FORMATS.includes(value.type),
    ),
});
