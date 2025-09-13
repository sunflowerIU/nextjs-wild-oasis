"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

function Filter() {
  // step 1: get serachParams from the url
  const searchParams = useSearchParams();
  const activeFilter = searchParams.get("capacity") ?? "all";
  //   console.log(searchParams);

  //step 2: get current pathname of the url. eg ///cabins
  const pathname = usePathname();

  //step 3: get useRouter so that we can navigate to the desired url
  const router = useRouter();

  function handleFilter(filter) {
    //step 4: now in urlSearchParams insert the current params
    const params = new URLSearchParams(searchParams);
    // console.log(params);

    //step 5: now set the capacity params to the new params. is set only internally but not to the url directly
    params.set("capacity", filter);
    // console.log(params.toString());

    //step 6: now to navigate into that desired url use router
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }
  return (
    <div className="border border-primary-800 flex">
      <Button
        filter="all"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        All Cabins
      </Button>
      <Button
        filter="small"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        1&mdash; 3 guests
      </Button>

      <Button
        filter="medium"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        4&mdash; 7 guests
      </Button>
      <Button
        filter="large"
        handleFilter={handleFilter}
        activeFilter={activeFilter}
      >
        8&mdash; 12 guests
      </Button>
    </div>
  );
}

function Button({ filter, handleFilter, activeFilter, children }) {
  return (
    <button
      onClick={() => handleFilter(filter)}
      className={` px-5 py-2 hover:bg-primary-700 ${
        activeFilter === filter ? "bg-primary-700 text-primary-50 disabled" : ""
      }`}
    >
      {children}
    </button>
  );
}

export default Filter;
