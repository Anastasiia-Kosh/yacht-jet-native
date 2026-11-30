import { z } from "zod";

const isValidDate = (value: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) return false;

  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));

  return (
    date.getFullYear() === Number(year) &&
    date.getMonth() === Number(month) - 1 &&
    date.getDate() === Number(day)
  );
};
const isFutureOrToday = (value: string) => {
  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return value >= todayString;
};

export const bookingSchema = z.object({
  firstName: z.string().min(2, "At least 2 characters").max(30),
  lastName: z.string().min(2, "At least 2 characters").max(30),
  email: z.email({ error: "Please enter a valid email" }),
  phone: z.string().min(10, "Please enter a valid phone number"),
  guests: z.number().int().min(1, "At least 1 guest"),
departureDate: z
  .string()
  .min(1, "Please select departure date")
  .refine(isValidDate, "Please select a valid date")
  .refine(isFutureOrToday, "Departure date cannot be in the past"),
});

export const bookingStorageSchema = z.array(
  z.object({
    id: z.string(),
    trip: z.object({
      id: z.string(),
      title: z.string(),
      location: z.string(),
      price: z.number(),
      duration: z.number(),
      yachtType: z.string(),
    }),
    customer: bookingSchema,
    returnDate: z.string(),
    createdAt: z.string(),
    status: z.enum(["pending", "cancelled"]),
  }),
);

export type BookingFormData = z.infer<typeof bookingSchema>;
