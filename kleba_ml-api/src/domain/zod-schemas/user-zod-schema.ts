import { z } from "zod";

// Validation schema for creating a new User entity.
// Ensures that all required identity and authentication fields meet basic constraints.
export const createUserSchema = z.object({
  // Required first name of the user.
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(100, "First name cannot exceed 100 characters"),

  // Required last name of the user.
  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(100, "Last name cannot exceed 100 characters"),

  // Unique username used for authentication or display.
  userName: z
    .string()
    .min(1, "Username is required")
    .max(100, "Username cannot exceed 100 characters"),

  // Email address used for login or notification purposes.
  email: z
    .email("Invalid email address")
    .max(100, "Email cannot exceed 100 characters"),

  // Secure password hash; raw passwords must never appear here.
  passwordHash: z.string().min(1, "Password hash is required"),

  // Optional foreign key linking the user to a team.
  teamId: z.number().int().positive().optional(),
});

// Validation schema for updating a User entity.
// Partial schema allows modification of only the provided fields.
export const updateUserSchema = createUserSchema.partial();

// Strongly typed DTOs used across controllers and use cases.
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
