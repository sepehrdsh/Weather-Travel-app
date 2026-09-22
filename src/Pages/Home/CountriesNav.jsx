function CountriesNav() {



    return (
        <nav className="w-full px-6">
            <div className="flex justify-center">
             <ul className="menu menu-horizontal bg-base-200 rounded-box px-5">
                <li>
                    <button> آسیا </button>  
                     </li>
                <li>
                    <button> آفریقا </button>  
                     </li>
                <li>
                    <button> آمریکای شمالی </button>  
                     </li>
                <li>
                    <button> آمریکای جنوبی </button>   
                     </li>
                <li>
                    <button> قطب جنوب  </button> 
                     </li>
                <li>
                     <button> اروپا </button> 
                     </li>
                <li>
                     <button> اقیانوسیه  </button> 
                     </li>
              </ul>
            </div>
        </nav>


    )
};

export default CountriesNav;