import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { bookingStorageSchema } from "@/schemas/bookingSchema";
import type { Booking, NewBooking } from "@/types/booking";

type BookingContextType = {
  bookings: Booking[];
  isLoaded: boolean;
  addBooking: (data: NewBooking) => Promise<void>;
  cancelBooking: (id: string) => Promise<void>;
  getBookingById: (id: string) => Booking | undefined;
};

const BookingContext = createContext<BookingContextType | null>(null);

const STORAGE_KEY = "@yachtjet/my-bookings";

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Завантажуємо бронювання зі сховища під час запуску
  useEffect(() => {
    const loadBookings = async () => {
      try {
        const storedBookings = await AsyncStorage.getItem(STORAGE_KEY);

        if (storedBookings) {
          const parsed: unknown = JSON.parse(storedBookings);
          const result = bookingStorageSchema.safeParse(parsed);
          if (result.success) {
            setBookings(result.data);
          }
        }
      } catch (error) {
        console.warn("Failed to load bookings:", error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadBookings();
  }, []);

  // Додаємо нове бронювання
  const addBooking = useCallback(
    async (data: NewBooking) => {
      const newBooking: Booking = {
        ...data,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        status: "pending",
      };
      const updatedBookings = [newBooking, ...bookings];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
      setBookings(updatedBookings);
    },
    [bookings],
  );

  // Скасовуємо бронювання
  const cancelBooking = useCallback(
    async (id: string) => {
      const updatedBookings = bookings.map((booking) =>
        booking.id === id ? { ...booking, status: "cancelled" as const } : booking,
      );
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
      setBookings(updatedBookings);
    },
    [bookings],
  );

  // Знаходимо бронювання за його ID
  const getBookingById = useCallback(
    (id: string) => bookings.find((booking) => booking.id === id),
    [bookings],
  );

  const value = useMemo(
    () => ({
      bookings,
      isLoaded,
      addBooking,
      cancelBooking,
      getBookingById,
    }),
    [bookings, isLoaded, addBooking, cancelBooking, getBookingById],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error("useBooking must be used within BookingProvider");
  }

  return context;
}
