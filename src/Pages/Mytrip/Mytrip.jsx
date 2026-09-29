import { useReducer, useState } from "react";
import destinations, { travelTypePrices, mockCompanions } from "../../Data/travelMockData";
import Modal from "../../Components/Modal";


const initialTripState = {
    destinationId: null,
    travelType: null,        
    companions: [],         
    extraCompanions: ["", "", ""], 
    budget: "",
};
function tripState(state , action) {

    if(action.type === "SET_ID"){
            return{...state , destinationId : action.payload};
      } else if (action.type === "SET_TRAVEL_TYPE"){
            return{...state , travelType : action.payload}

        } else if (action.type === "SET_COMPANIONS" ) {
            return{...state , companions : action.payload}

        } else if (action.type === "SET_NAME"){
            const newList = [...state.extraCompanions];
            newList[action.index] = action.payload;
            return{...state , extraCompanions : newList};

        } else if (action.type === "SET_BUDGET"){
            return{...state , budget : action.payload};
        } else if (action.type === "LOAD_TRIP") {
            return action.payload;

        } else if (action.type === "RESET") {
            return initialTripState;
        } else {
            return state;
        }
    }




function Mytrip() {
    

    const [select , setSelect] = useState(false);
    const [trips , setTrips] =useState([]);
    const[edit , setEdit] = useState(null);
    const [state , dispatch] = useReducer(tripState , initialTripState);
    const [expenseTripId , setExpenseTripId] = useState(null);
    const [expenseName , setExpenseName] = useState("");
    const [expenseAmount , setExpenseAmount] = useState("");

    function closemodal () {
        setSelect(false);
        setEdit(null);
        dispatch({type : "RESET"});

    }

    function handleSd(destination) {
        setSelect(destination);
        dispatch({type : "SET_ID" , payload: destination.id});
        
    }
    
    function handleAdd(){
        const newTrip = {
            id: Date.now(),
            destination : select,
            form : state,
            // remaining : Number(state.budget) - travelTypePrices[state.travelType],
            expenses : [],
        };

        if(edit) {
            setTrips(trips.map((trip) => trip.id === edit ? {...newTrip , id :edit} : trip));
        } else {
            setTrips([...trips , newTrip]);
        }
        closemodal();
    }
   
    function handleDel(id){
        setTrips(trips.filter((trip) =>trip.id !== id));

    }


    function handleed(trip){
        setSelect(trip.destination);
        setEdit (trip.id);
        dispatch({type : "LOAD_TRIP" , payload : trip.form})

    }
    
    function handleAddExpense(tripId) {
        if(expenseName === "" || expenseAmount === ""){
            return;
        }
        const newExpense = {
        id: Date.now(),
        name: expenseName,
        amount: Number(expenseAmount),
    };
        setTrips(trips.map((trip) =>
        trip.id === tripId ? {...trip , form: {...trip.form , budget : Number(trip.form.budget) - Number(expenseAmount)},
         expenses : [...trip.expenses , newExpense],}  : trip
    ));

    setExpenseName("");
    setExpenseAmount("");
    setExpenseTripId(null);

    }

return(
    <div className="flex gap-5">

        <aside className="fixed left-260 top-24 h-[calc(100vh-6rem)] w-72 overflow-y-auto p-4">
            <h2>مقصد های من</h2>

            {trips.length === 0 && <p>هنوز مقصدی اضافه نشده</p>}

            {trips.map((trip) => (
                <div key={trip.id} className="card">
                    <h3>{trip.destination.title}</h3>
                    <p>type of trip : {trip.form.travelType}</p>
                    <p>travel cost : {travelTypePrices[trip.form.travelType]}</p>
                    <p>companions : {trip.form.companions.join(" ، ")}</p>
                    <p>extra : {trip.form.extraCompanions.filter((n) =>n !=="").join(" ، ")}</p>
                    <p>budget : {trip.form.budget}</p>
                    {trip.expenses.map((ex) => (
                     <p key={ex.id}>{ex.name} : {ex.amount}</p>
                    ))}
                    {expenseTripId === trip.id && (
                        <div className="mt-2">
                            <input type="text" className="input" placeholder="done job" value={expenseName} onChange={(e) =>setExpenseName(e.target.value)} />
                            <input type="number" className="input" placeholder="cost$" value={expenseAmount} onChange={(e) => setExpenseAmount(e.target.value)} />
                            <button className="btn" onClick={()=> handleAddExpense(trip.id)}> submit </button>
                        </div>
                    )}
                    <div className="flex mt-3">
                        <button className="btn" onClick={() => setExpenseTripId(trip.id)}> add </button>
                        <button className="btn" onClick={() => handleed(trip)}> edit </button>
                        <button className="btn" onClick={() => handleDel(trip.id)}> delete </button>
                    </div>
                </div>
            ))}
        </aside>

        <div className="flex-1 mr-75">
            <div className="grid grid-cols-3">
                {destinations.map((destination) => (
                <div key={destination.id}>
                    <img src={destination.image} alt={destination.title} />
                    <div className="pt-10 pb-10">
                    <button onClick={() => handleSd(destination)} className="cursor-pointer">
                        <h3>{destination.title}</h3>
                    </button>
                    </div>
                </div>
                ))}
            </div>

            {select && (
                <Modal onClose={closemodal}>
                    <h3>{select.title}</h3>
                    <select className="select" value={state.travelType || "" } onChange={(e) => dispatch({type : "SET_TRAVEL_TYPE" , payload : e.target.value })}>
                        <option value="" disabled> نوع سفر </option>
                        <option value="land" > زمینی </option>
                        <option value="sea" > دریایی </option>
                        <option value="air" > هوایی </option>

                    </select>
                    {state.travelType && (
                        <p className="mt-2">هزینه: {travelTypePrices[state.travelType]}</p>
                    )}
                    <p>لطفا همراهان مورد نظر خو را از لیست زیر انتخاب کنید</p>
                    <select multiple className="select" value={state.companions} onChange={(e) => dispatch({type: "SET_COMPANIONS" , payload : Array.from(e.target.selectedOptions , (option) =>option.value)})}>
                    {mockCompanions.map((name) => (
                    <option key={name} value={name}>{name}</option>
                    ))}
                    </select>

                    <input type="text" className="input" placeholder="extra companion" value={state.extraCompanions[0]} onChange={(e) => dispatch({type :"SET_NAME" , index : 0 , payload : e.target.value})} />
                    <input type="text" className="input" placeholder="extra companions 2" value={state.extraCompanions[1]} onChange={(e) => dispatch({type : "SET_NAME" , index : 1 , payload : e.target.value})} />
                    <input type="number" className="input" placeholder="whole budget" value={state.budget} onChange={(e) => dispatch({type : "SET_BUDGET" , payload : e.target.value })} />
                    <button type="button" className="btn btn-primary" onClick={handleAdd}> {edit ? "SavedChanges " : " AddToDestination "} </button>
                </Modal>
            )}
            </div>
        </div>
    );
  }
export default Mytrip;