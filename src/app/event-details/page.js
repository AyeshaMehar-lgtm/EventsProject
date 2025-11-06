import Event from "@/components/Event";
import { EventData } from "@/data";

export default function EventList() {
  return (
    <div>
      {EventData.map((event) => (
        <Event
          key={event.id}
          address={event.address}
          date={event.date}
          id={event.id}
          image={event.image}
          title={event.title}
        />
      ))}
    </div>
  );
}
