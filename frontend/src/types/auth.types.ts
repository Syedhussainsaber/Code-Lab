import {z} from 'zod';

export const SignUpSchema = z.object({
    email: z.string().email({message: "Email is required"}),
    name: z.string().min(3, {message: "Name is required"}),
    password: z.string().min(6, {message: "Password is required"}),
})

export type SignUpType = z.infer<typeof SignUpSchema>


export const LoginSchema = z.object({
  email:z.string().email("Enter a valid email"),
  password:z.string().min(6 , "Password must be atleast of 6 characters"),

})

export type LoginType = z.infer<typeof LoginSchema>