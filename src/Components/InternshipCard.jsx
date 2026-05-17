const InternshipCard = ({ internship,filters }) => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border hover:shadow-md transition">

      <div className="flex justify-between items-start">
        
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            {internship.title}
          </h2>

          <p className="text-gray-500 mt-1">
            {internship.company_name}
          </p>
        </div>

        <span className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full">
          Actively Hiring
        </span>

      </div>

      <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        
        <div className="min-w-0">
          <p className="text-gray-400">Location</p>

         <p className="font-medium break-words leading-6">

  {filters.location
    ? internship.location_names
        ?.filter((loc) =>
          loc
            .toLowerCase()
            .includes(
              filters.location.toLowerCase()
            )
        )
        .join(", ")
    : internship.location_names?.join(", ")}

</p>
        </div>

        <div>
          <p className="text-gray-400">Duration</p>

          <p className="font-medium">
            {internship.duration}
          </p>
        </div>

        <div>
          <p className="text-gray-400">Stipend</p>

          <p className="font-medium">
            {internship.stipend?.salary || "Not Disclosed"}
          </p>
        </div>

        <div>
          <p className="text-gray-400">Start Date</p>

          <p className="font-medium">
            Immediately
          </p>
        </div>

      </div>

      <div className="mt-5 flex items-center justify-between">

        <div className="flex gap-2 flex-wrap">

          <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
            Internship
          </span>

          {internship.work_from_home && (
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              Work From Home
            </span>
          )}

        </div>

        <button className="text-blue-600 font-semibold hover:underline">
          View Details
        </button>

      </div>

    </div>
  );
};

export default InternshipCard;