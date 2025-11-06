// import Link from 'next/link';
// import { EventData } from '@/data';
// import Image from 'next/image';

// const Details = ({id}) => {
//     let data = EventData.find((event)=>event.id == id);

//     console.log(data)

//   return (
//     <div className="bg-neutral-200 min-h-screen flex flex-col gap-4">
// 			<div className="flex justify-center items-center h-[160px] px-7 bg-gradient-to-r from-teal-500 to-sky-300 relative">
// 				<div className="absolute left-10">
// 					<button className="p-2 rounded-lg cursor-pointer hover:bg-gray-300/40">
// 						<Link href={"/"} className='text-white'>
//               Go Back
// 						</Link>
// 					</button>
// 				</div>

// 				<h1 className="text-2xl sm:text-4xl text-white -mt-8">{data.title}</h1>

// 				 <div className="absolute top-30 w-[40%] flex flex-col gap-10">
// 			 <div className="bg-gray-700 flex gap-5 sm:gap-10 items-center justify-center p-8 rounded-md">
// 						{ <img
// 							src={data.image}
// 							alt="course"
// 						className="rounded-full w-25 sm:w-35 lg:w-45 h-25 sm:h-35 lg:h-45 border-2 border-white"
// 						/>}
//            <Image href={data.image}/>
// 						<div className="flex flex-col gap-3 text-teal-300 text-sm sm:text-[16px]">
// 							<p className="flex flex-col gap-2">
// 								📆{data.date}
// 							</p>

// 							<p className="flex flex-col gap-2">
// 								📍{data.address}
// 							</p>
// 						</div>
// 					</div>
// 					<div className="text-center text-black">
// 						Lorem ipsum dolor, sit amet consectetur adipisicing elit.
// 						Praesentium, officiis itaque omnis ullam, mollitia in velit optio
// 						quam doloremque vero magnam rem, laborum eum. Eaque, sequi tempore!
// 					</div>
// 				</div>
// 			</div>
// 			</div>

//   );
// };

// export default Details;

import Link from "next/link";
import { EventData } from "@/data";
import Image from "next/image";

const Details = ({ id }) => {
  let data = EventData.find((event) => event.id == id);

  console.log(data);

  return (
    <div className="bg-neutral-200 min-h-screen flex flex-col gap-4">
      <div className="flex justify-center items-center h-[160px] px-7 bg-gradient-to-r from-teal-500 to-sky-300 relative">
        <div className="absolute left-10">
          <button className="p-2 rounded-lg cursor-pointer hover:bg-gray-300/40">
            <Link href={"/"} className="text-white">
              Go Back
            </Link>
          </button>
        </div>

        <h1 className="text-2xl sm:text-4xl text-white -mt-8">{data.title}</h1>

        <div className="absolute top-30 w-[35%] flex flex-col gap-10">
          <div className="bg-gray-700 flex gap-5 sm:gap-10 items-center justify-center p-8 rounded-md">
            <div className="relative w-[180px] h-[180px] shrink-0">
              <div className="absolute inset-0 rounded-full border-2 border-white"></div>
              <Image
                src={data.image}
                alt={data.title}
                width={180}
                height={180}
                className="object-cover rounded-full w-full h-full"
              />
            </div>
            <div className="flex flex-col gap-3 text-teal-300 text-sm sm:text-[16px]">
              <p className="flex flex-col gap-2">📆 {data.date}</p>
              <p className="flex flex-col gap-2">📍 {data.address}</p>
            </div>
          </div>
          <div className="text-center text-black max-w-2xl mx-auto leading-relaxed">
            Everyone can learn to code! Yes, everyone! In this live event, we
            are going to go through all the key basics and get you started with
            programming as well.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
