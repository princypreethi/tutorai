"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import type { Tutor } from "@/lib/types";

export function BookingCalendar({
  availability,
}: {
  availability: Tutor["availability"];
}) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const dayOfWeek = date ? format(date, "EEEE") : "";
  const availableTimes = availability[dayOfWeek] || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Book a Session</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(newDate) => {
            setDate(newDate);
            setSelectedTime(null);
          }}
          className="rounded-md border"
          disabled={(date) =>
            date < new Date(new Date().setDate(new Date().getDate() - 1))
          }
        />
        {date && (
          <div>
            <h3 className="text-md font-medium mb-3">
              Available Times for {format(date, "PPP")}
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {availableTimes.length > 0 ? (
                availableTimes.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))
              ) : (
                <p className="text-sm text-muted-foreground col-span-3 text-center py-4">
                  No availability on this day.
                </p>
              )}
            </div>
          </div>
        )}
        <Button className="w-full" size="lg" disabled={!date || !selectedTime}>
          Book for {selectedTime}
        </Button>
      </CardContent>
    </Card>
  );
}
