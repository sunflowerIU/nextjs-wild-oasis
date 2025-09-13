import { getCabin, getCabins } from "@/_lib/data-service";
import Cabin from "@/app/_components/Cabin";
import Reservation from "@/app/_components/Reservation";
import Spinner from "@/app/_components/Spinner";

import { Suspense } from "react";

//dynamic metadata
export async function generateMetadata({ params }) {
  const { name } = await getCabin(params.cabinId);
  return {
    title: `Cabin ${name}`,
  };
}

//make dynamic route into static by getting all params(cabinId) and tellling to next js
export async function generateStaticParams() {
  const cabins = await getCabins();
  const ids = cabins.map((cabin) => ({
    cabinId: String(cabin.id),
  }));

  //   console.log(ids);
  return ids;
}

export default async function Page({ params }) {
  /////////////////////////////////////
  // //for cabins
  // const cabin = await getCabin(params.cabinId);

  // //for booked dates of cabins
  // const bookedDates = await getBookedDatesByCabinId(params.cabinId);

  // //for settings
  // const settings = await getSettings();
  //these are blocking each other so we can do promise.all to execute them parallelly

  // const [cabin, bookedDates, settings] = await Promise.all([
  //   getCabin(params.cabinId),
  //   await getBookedDatesByCabinId(params.cabinId),
  //   getSettings(),
  // ]);
  /////////////////////////////////////
  const cabin = await getCabin(params.cabinId);
  const { name } = cabin;
  return (
    <div className="max-w-6xl mx-auto mt-8">
      <Cabin cabin={cabin} />
      <div>
        <h2 className="text-5xl font-semibold text-center">
          Reserve cabin {name} today. Pay on arrival.
        </h2>
        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
        </Suspense>
      </div>
    </div>
  );
}
