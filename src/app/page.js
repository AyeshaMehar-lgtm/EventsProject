import { EventData } from "@/data";
import Event from "../components/Event";

const page = () => {
  return (
    <div className="min-h-screen bg-gray-200 flex flex-col items-center py-10 gap-6">
      {EventData.map((event, index) => (
        <Event
          key={index}
          title={event.title}
          date={event.date}
          address={event.address}
          image={event.image}
          id={event.id}
        />
      ))}
    </div>
  );
};

export default page;
