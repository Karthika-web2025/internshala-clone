import { ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-white border-b sticky top-0 z-50">
     <nav className="bg-white border-b sticky top-0 z-50">

  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

    {/* Logo */}
    <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">
      Internshala
    </h1>

    {/* Menu Items */}
    <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">

      <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition">
        <span>Internships</span>
        <ChevronDown size={18} />
      </div>

      <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition relative">
        <span>Courses</span>

     

        <ChevronDown size={18} />
      </div>

      <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition">
        <span>Jobs</span>
        <ChevronDown size={18} />
      </div>

      <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition">
        <span>Login</span>
        <ChevronDown size={18} />
      </div>

      <div className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition">
        <span>Register</span>
        <ChevronDown size={18} />
      </div>

    </div>

  </div>

</nav>
    </nav>
  );
};

export default Navbar;