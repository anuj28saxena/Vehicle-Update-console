
type Props = {
  status: "active" | "busy" | "error";
};

const Header = ({ status }: Props) => {
  const connectionStatus = status === "error" ? "Disconnected" : "Connected";

  return (
    <>
    
    <div className="flex justify-between items-center mb-4 flex-wrap">
      <h1 className="text-xl font-bold">Mahindra Thar Roxx</h1>

      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
        
        {/* Top Row */}
        <div className="flex items-center gap-3">
          
          {/* Hide below 640px */}
          <span className="hidden sm:inline text-xs sm:text-sm md:text-base">
            {connectionStatus}
          </span>

          {/* Hide below 640px */}
          <span className="hidden sm:inline px-4 py-1 rounded-full bg-green-500/20 text-green-400 capitalize">
            {status}
          </span>

          <span className="rounded-full p-2 border border-[#303434] cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#5ab9c1" viewBox="0 0 256 256">
              <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"></path>
            </svg>
          </span>

        </div>
      </div>
 
    </div>

     <div className="flex justify-start items-start gap-2 my-2">
        {/* Show ONLY below 640px */}
            <span className="sm:hidden text-s">
              {connectionStatus} -
            </span>

          <span className="sm:hidden text-s rounded-full text-green-400 capitalize">
            {status}
          </span>
      </div>

    </>

  );
};

export default Header;