import { useState } from 'react';
import { Platform } from 'react-native';
import { formatDateToFrench } from '../utils/date';
import { formatTimeHHmm } from '../utils/time';
import { formatDateTimeToFrench } from '../utils/datetime';

export const useDateTime = (initialDate?: Date, initialTime?: Date, initialDateTime?: Date) => {
  const [date, setDate] = useState<Date | undefined>(initialDate || new Date());
  const [time, setTime] = useState<Date | undefined>(initialTime || new Date());
  const [dateTime, setDateTime] = useState<Date | undefined>(initialDateTime || new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showDateTimePicker, setShowDateTimePicker] = useState(false);
  const [dateTimePickerMode, setDateTimePickerMode] = useState<'date' | 'time' | 'datetime'>('date');

  const handleDateChange = (_e: any, selected?: Date | undefined) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selected) setDate(selected);
  };

  const handleTimeChange = (_e: any, selected?: Date | undefined) => {
    setShowTimePicker(Platform.OS === "ios");
    if (selected) setTime(selected);
  };

  const handleDateTimeChange = (_e: any, date?: Date | undefined) => {
    if (date === undefined) {
      setShowDateTimePicker(false);
      return;
    }
    
    if (Platform.OS === 'android') {
      if (dateTimePickerMode === 'date') {
        setDateTime(currentDateTime => {
          const next = new Date(currentDateTime || new Date());
          next.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
          return next;
        });
        setDateTimePickerMode('time');
        setShowDateTimePicker(true);
      } else {
        setDateTime(currentDateTime => {
          const next = new Date(currentDateTime || new Date());
          next.setHours(date.getHours(), date.getMinutes(), date.getSeconds());
          return next;
        });
        setShowDateTimePicker(false);
      }
    } else {
      // iOS
      setDateTime(date);
      setShowDateTimePicker(false);
    }
  };

  const openDatePicker = () => setShowDatePicker(true);
  const openTimePicker = () => setShowTimePicker(true);
  const openDateTimePicker = () => {
    if (Platform.OS === 'android') {
      setDateTimePickerMode('date');
      setShowDateTimePicker(true);
    } else {
      setDateTimePickerMode('datetime');
      setShowDateTimePicker(true);
    }
  };

  const closeDatePicker = () => setShowDatePicker(false);
  const closeTimePicker = () => setShowTimePicker(false);
  const closeDateTimePicker = () => setShowDateTimePicker(false);

  return {
    date,
    time,
    dateTime,
    showDatePicker,
    showTimePicker,
    showDateTimePicker,
    dateTimePickerMode,
    
    formattedDate: date ?  formatDateToFrench(date) : "",
    formattedTime: time ? formatTimeHHmm(time) : "",
    formattedDateTime: dateTime ? formatDateTimeToFrench(dateTime) : "",
    
    setDate,
    setTime,
    setDateTime,
    
    handleDateChange,
    handleTimeChange,
    handleDateTimeChange,
    
    openDatePicker,
    openTimePicker,
    openDateTimePicker,
    closeDatePicker,
    closeTimePicker,
    closeDateTimePicker
  };
};