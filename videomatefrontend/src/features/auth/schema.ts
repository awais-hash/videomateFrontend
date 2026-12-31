import {z} from 'zod'

export const loginSchema = z.object({
    identifier : z.string().trim().min(1, "Email or Username is required"),
    password : z.string().min(1, "Password is Required")

});

export type LoginValues = z.infer<typeof loginSchema>;

const MAXSIZE = 2 * 1024 * 1024;
const Types = ["image/jpeg", "image/png", "image/webp"];

const image = z.custom<FileList>()
.refine((files)=> !files?.[0] || files[0].size <= MAXSIZE, "Max Size is 2 MB")
.refine ((files)=> !files?.[0] || Types.includes(files[0].type), "Use JPG, PNG or WEBP")




export const registerSchema = z.object({
  fullName: z.string().trim().min(3, "Full name must be at least 3 characters").max(50),
  userName: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(20)
    .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers and underscore"),
  email: z.email("Enter a valid email"),
  password: z
    .string()
    .min(8, "At least 8 characters")
    .regex(/[A-Z]/, "Add one uppercase letter")
    .regex(/[0-9]/, "Add one number")
    .regex(/[^A-Za-z0-9]/, "Add one special character"),
  avatar: image.refine((files) => files?.length === 1, "Avatar is required"),
  coverImage: image,
});

export type RegisterValues = z.infer<typeof registerSchema>;