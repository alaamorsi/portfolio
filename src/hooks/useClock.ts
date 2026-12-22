import { useEffect, useState } from "react";

/** Local time in the given zone, updated every second. Empty until mounted. */
export function useClock(timeZone: string) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { timeZone, timeStyle: "medium" });
    const update = () => setTime(format.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}
