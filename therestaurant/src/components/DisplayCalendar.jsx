import React, { useState, useEffect, useRef } from "react";

// using https://fullcalendar.io/docs/react
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import "./DisplayCalendar.css"; 

export const DisplayCalendar = () => {
  const [events, setEvents] = useState([]);
  const [date, setDate] = useState(Date.now());
  const [searchDate, setSearchDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const calendarRef = useRef();

  const handleDateClick = (arg) => {
    setSelectedDate(arg.date);
  };

  useEffect(() => {
    const fetchEvents = async () => {
      const eventsForDates = [];
      const today = new Date();
      for (let i = 0; i < 365; i++) {
        // display events for 365 days ahead, starting from Date.now()
        const currentDate = new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate() + i
        );
        const eventsForDate = [
          {
            title: "18:00-20:45",
            start: new Date(
              currentDate.getFullYear(),
              currentDate.getMonth(),
              currentDate.getDate(),
              18,
              0
            ),
            end: new Date(
              currentDate.getFullYear(),
              currentDate.getMonth(),
              currentDate.getDate(),
              20,
              45
            ),
          },
          {
            title: "21:00-23:45",
            start: new Date(
              currentDate.getFullYear(),
              currentDate.getMonth(),
              currentDate.getDate(),
              21,
              0
            ),
            end: new Date(
              currentDate.getFullYear(),
              currentDate.getMonth(),
              currentDate.getDate(),
              23,
              45
            ),
          },
        ];
        eventsForDates.push(...eventsForDate);
      }
      setEvents(eventsForDates);
    };

    fetchEvents();
  }, []);

  const handleSearchDate = (e) => {
    const selectedDate = new Date(e.target.value);
    setSearchDate(selectedDate);
    calendarRef.current.getApi().gotoDate(selectedDate);
  };

  return (
    <div>
      <input type="date" onChange={handleSearchDate} />
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        weekNumbers={true}
        firstDay={1}
        events={events}
        selectable={true}
        select={(event) => console.log(event)}
        validRange={{
          start: new Date(Date.now()),
          end: new Date(Date.now() + 365 * 86400000),
        }}
        dayCellContent={(e) => {
          const dateString = e.date.toISOString().slice(0, 10);
          if (
            searchDate &&
            dateString === searchDate.toISOString().slice(0, 10)
          ) {
            return (
              <>
                <div>{e.dayNumberText}</div>
                <div>{dateString}</div>
              </>
            );
          } else {
            return <div>{e.dayNumberText}</div>;
          }
        }}
      />
    </div>
  );
};
