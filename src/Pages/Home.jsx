import axios from "axios";
import { useEffect, useMemo, useState } from "react";

import Navbar from "../Components/Navbar";
import FilterSidebar from "../Components/FilterSideBar";
import InternshipCard from "../Components/InternshipCard";

const Home = () => {

  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    profile: "",
    location: "",
    duration: "",
    stipend: "",
  });

  const fetchInternships = async () => {
    try {

      const response = await axios.get(
        "https://internshala.com/hiring/search"
        
      );

      console.log(response.data);

      const internshipsData =
        response.data?.internships_meta || {};

      const internshipArray =
        Object.values(internshipsData);

      setInternships(internshipArray);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

 useEffect(() => {

  const loadInternships = async () => {
    await fetchInternships();
  };

  loadInternships();

}, []);

  

 const filteredInternships = useMemo(() => {

  return internships.filter((item) => {

    const title =
      item.title?.toLowerCase() || "";

    const locations =
      item.location_names || [];

    const duration =
      item.duration?.toLowerCase() || "";

    const stipendText =
      item.stipend?.salary
        ?.replace(/[^0-9]/g, "") || "0";

    const stipendValue =
      parseInt(stipendText);

    const keyword =
      filters.keyword?.toLowerCase() || "";

    // Profile Match

    const profileMatch =
      filters.profile === "" ||
      title.includes(
        filters.profile.toLowerCase()
      );

    // Location Match

    const locationMatch =
      filters.location === "" ||
      locations.some((loc) =>
        loc
          .toLowerCase()
          .includes(
            filters.location.toLowerCase()
          )
      );

    // Duration Match

    const durationMatch =
      filters.duration === "" ||
      duration.includes(
        filters.duration.toLowerCase()
      );

    // Stipend Match

    const stipendMatch =
      stipendValue >=
      Number(filters.stipend) * 1000;

    // Work From Home Match

    const workFromHomeMatch =
      !filters.workFromHome ||
      item.work_from_home;

    // Part Time Match

    const partTimeMatch =
      !filters.partTime ||
      item.part_time;

    // Keyword Match

    const keywordMatch =
      keyword === "" ||
      title.includes(keyword) ||
      locations.join(" ")
        .toLowerCase()
        .includes(keyword);

    // FINAL FILTER

    return (
      profileMatch &&
      locationMatch &&
      durationMatch &&
      stipendMatch &&
      workFromHomeMatch &&
      partTimeMatch &&
      keywordMatch
    );

  });

}, [internships, filters]);
  return (
    <div>

      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-6">

        <div className="mb-5 text-center">

          <h1 className="text-2xl font-bold text-gray-800">
            {filteredInternships.length} Total Internships
          </h1>

          <p className="text-gray-500 mt-1">
            Latest internships matching your preferences
          </p>

        </div>

        <div className="grid lg:grid-cols-4 gap-6">

          <div>
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
            />
          </div>

          <div className="lg:col-span-3 space-y-5">

            {loading ? (

              <div className="text-center py-20 text-lg font-medium">
                Loading internships...
              </div>

            ) : filteredInternships.length === 0 ? (

              <div className="bg-white p-10 rounded-xl text-center shadow-sm border">

                <h2 className="text-xl font-semibold">
                  No internships found
                </h2>

                <p className="text-gray-500 mt-2">
                  Try changing your filters
                </p>

              </div>

            ) : (

              filteredInternships.map((internship) => (

                <InternshipCard
                  key={internship.id}
                  internship={internship}
                   filters={filters}
                />

              ))

            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default Home;