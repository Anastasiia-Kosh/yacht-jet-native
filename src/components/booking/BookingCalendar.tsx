import { StyleSheet, View } from "react-native";
import { Calendar, type CalendarProps } from "react-native-calendars";

type BookingCalendarProps = {
  value: string;
  onChange: (date: string) => void;
  duration: number;
};

const formatLocalDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function BookingCalendar({
  value,
  onChange,
  duration,
}: BookingCalendarProps) {
  const returnDate = value ? new Date(`${value}T12:00:00`) : null;

  if (returnDate) {
    returnDate.setDate(returnDate.getDate() + duration - 1);
  }

  const markedDates: NonNullable<CalendarProps["markedDates"]> = {};

  if (value && returnDate) {
    const departure = new Date(`${value}T12:00:00`);

    for (
      const date = new Date(departure);
      date <= returnDate;
      date.setDate(date.getDate() + 1)
    )
      markedDates[formatLocalDate(date)] = {
        color: "#D9E5EF",
        textColor: "#102A43",
      };

    markedDates[value] = {
      startingDay: true,
      color: "#102A43",
      textColor: "#FFFFFF",
    };

    markedDates[formatLocalDate(returnDate)] = {
      endingDay: true,
      color: "#102A43",
      textColor: "#FFFFFF",
    };
  }

  const today = new Date();
  const maxDate = new Date(today);
  maxDate.setFullYear(maxDate.getFullYear() + 1);

  if (!value || !markedDates[formatLocalDate(today)]) {
    markedDates[formatLocalDate(today)] = {
      textColor: "#6fbbf9",
    };
  }

  return (
    <View>
      <Calendar
        style={styles.calendar}
        onDayPress={(day) => {
          onChange(day.dateString);
        }}
        markingType="period"
        markedDates={markedDates}
        minDate={formatLocalDate(today)}
        maxDate={formatLocalDate(maxDate)}
        theme={{
          backgroundColor: "#FFFFFF",
          calendarBackground: "#FFFFFF",
          textSectionTitleColor: "#102A43",
          monthTextColor: "#102A43",
          textDayFontFamily: "LoraRegular",
          textDayFontWeight: "400",
          textMonthFontFamily: "LoraRegular",
          textDayHeaderFontFamily: "LoraRegular",
          textDayFontSize: 15,
          textMonthFontSize: 18,
          textDayHeaderFontSize: 13,
          arrowColor: "#102A43",
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  calendar: {
    borderRadius: 8,
    borderColor: "#102A43",
    borderWidth: 1,
  },
});
