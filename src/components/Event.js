import Link from "next/link";
import Image from "next/image";

const Event = ({ title, date, address, image, id }) => {
  return (
    <div className="flex bg-white rounded-lg overflow-hidden shadow-md w-[700px]">
      <Image
        src={image}
        alt={title}
        width={300}
        height={200}
        className="w-1/3 object-cover"
      />

      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="text-gray-500 mt-1">{date}</p>
          <p className="text-gray-600">{address}</p>
        </div>

        <div className="flex justify-end">
          <Link
            href={`event-details/${id}`}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Explore Event →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Event;
