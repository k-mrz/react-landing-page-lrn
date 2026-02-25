import { React, useRef, useEffect } from "react"

export default function MobileSearch({ open, onClose  }) {
  const searchRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const searchHandler = (e) => {
      if (searchRef.current && searchRef.current.contains(e.target) ) {
        onClose();
       }
     };
    
     document.addEventListener("touchstart", searchHandler);
     return () => document.addEventListener("touchstart", searchHandler);
  }, [open, onClose])

  if (!open) return null;

    return (
        <div className="sm:hidden fixed inset-0 z-50 bg-black px-4 py-4">
          <div
            ref={searchRef}
            className="px-4 py-3 border-gray-500 rounded-full p-2 shadow-sm "
          >
            <input
              autoFocus
              type="text"
              placeholder="Search..."
              className="w-full border-2 border-gray-600 rounded-full px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all duration-300 ease-in-out
              "
            />
          </div>
        </div>
      );
  

}

