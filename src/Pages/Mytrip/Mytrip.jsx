import { useReducer, useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthenticateContext";
import destinations, { travelTypePrices, mockCompanions } from "../../Data/travelMockData";
import Modal from "../../Components/Modal";


const initialTripState = {
    destinationId: null,
    travelType: null,        
    companions: [],         
    extraCompanions: ["", "", ""], 
    budget: "",
};

const travelTypeLabels = {
    land: "زمینی",
    sea: "دریایی",
    air: "هوایی",
};

function formatPrice(amount) {
    return amount.toLocaleString() + "تومان"
}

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
    
    const { user } = useContext(AuthContext);
    const [select , setSelect] = useState(false);
    const storageKey = "myTrips_" + (user ? user.name : "guest");
    const [trips , setTrips] =useState(() =>{
        const saved = JSON.parse(localStorage.getItem(storageKey));
        return saved || [];
    });
    const [edit , setEdit] = useState(null);
    const [state , dispatch] = useReducer(tripState , initialTripState);
    const [expenseTripId , setExpenseTripId] = useState(null);
    const [expenseName , setExpenseName] = useState("");
    const [expenseAmount , setExpenseAmount] = useState("");
    const [editingExpenseId , setEditingExpenseId] = useState(null);

    function updateTrips(newTrips) {
        setTrips(newTrips);
        localStorage.setItem(storageKey , JSON.stringify(newTrips));
    }

    function closemodal () {
        setSelect(false);
        setEdit(null);
        dispatch({type : "RESET"});

    }

    function handleSd(destination) {
        setSelect(destination);
        dispatch({type : "SET_ID" , payload: destination.id});
        
    }

    function getTripById(id) {
        for (let i = 0 ; i < trips.length; i++){
            if(trips[i].id === id){
                return trips[i];
            }
        }
        return null;
    }
    
    function handleAdd(){
        const ticketPrice = travelTypePrices[state.travelType] || 0;

        let totalExpense = 0;
        let prevExpense = [];
        if(edit){
            const originalTrip = getTripById(edit);
            if(originalTrip){
                prevExpense = originalTrip.expenses;
                for(let i =0 ; i <originalTrip.expenses.length ; i++){
                    totalExpense += originalTrip.expenses[i].amount;
                }
            }
        }

        const remainig = Number(state.budget) - ticketPrice - totalExpense;

        const newTrip = {
            id: Date.now(),
            destination : select,
            form : state,
            remaining :remainig,
            expenses : edit ? prevExpense : [],
        };

        if(edit) {
            updateTrips(trips.map((trip) => trip.id === edit ? {...newTrip , id :edit} : trip));
        } else {
            updateTrips([...trips , newTrip]);
        }
        closemodal();
    }
   
    function handleDel(id){
        updateTrips(trips.filter((trip) =>trip.id !== id));

    }


    function handleed(trip){
        setSelect(trip.destination);
        setEdit (trip.id);
        dispatch({type : "LOAD_TRIP" , payload : trip.form})

    }

    function handleSubmitExpense(tripId) {
        if(expenseName === "" || expenseAmount === ""){
            return;
        }
                if (editingExpenseId) {
            updateTrips(trips.map((trip) => {
                if (trip.id !== tripId) {
                    return trip;
                }

                let oldAmount = 0;
                const newExpenses = trip.expenses.map((ex) => {
                    if (ex.id === editingExpenseId) {
                        oldAmount = ex.amount;
                        return { ...ex, name: expenseName, amount: Number(expenseAmount) };
                    }
                    return ex;
                });

                const difference = oldAmount - Number(expenseAmount);

                return {
                    ...trip,
                    remaining: trip.remaining + difference,
                    expenses: newExpenses,
                };
            }));
        } else {
            const newExpense = {
                id: Date.now(),
                name: expenseName,
                amount: Number(expenseAmount),
            };

            updateTrips(trips.map((trip) =>
                trip.id === tripId
                    ? { ...trip, remaining: trip.remaining - Number(expenseAmount), expenses: [...trip.expenses, newExpense] }
                    : trip
            ));
        }

        setExpenseName("");
        setExpenseAmount("");
        setExpenseTripId(null);
        setEditingExpenseId(null);
    }

    function handleEditExpense(trip, expense) {
        setExpenseTripId(trip.id);
        setEditingExpenseId(expense.id);
        setExpenseName(expense.name);
        setExpenseAmount(String(expense.amount));
    }

    function handleDeleteExpense(tripId, expenseId) {
        updateTrips(trips.map((trip) => {
            if (trip.id !== tripId) {
                return trip;
            }

            let deletedAmount = 0;
            const newExpenses = [];
            for (let i = 0; i < trip.expenses.length; i++) {
                if (trip.expenses[i].id === expenseId) {
                    deletedAmount = trip.expenses[i].amount;
                } else {
                    newExpenses.push(trip.expenses[i]);
                }
            }

            return {
                ...trip,
                remaining: trip.remaining + deletedAmount,
                expenses: newExpenses,
            };
        }));
    }

return(
    <div className="px-4 py-6 md:px-8 md:py-8 lg:px-12 2xl:px-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem] 2xl:grid-cols-[1fr_24rem] lg:items-start">

            <section>
                <h2 className="mb-9 p-5 flex mr-2 badge badge-secondary justify-self-center   text-lg font-bold md:text-xl lg:text-2xl">مقاصد پیشنهادی</h2>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-3 2xl:grid-cols-4">
                    {destinations.map((destination) => (
                        <div key={destination.id} className="card overflow-hidden rounded-2xl bg-base-100 shadow-md transition-shadow hover:shadow-xl">
                            <div>
                                <img src={destination.image} alt={destination.title} className="h-32 w-full object-cover md:h-40 lg:h-48"/>
                            </div>
                            <div className="card-body items-center p-3 text-center md:p-4">
                                <button onClick={() => handleSd(destination)} className="btn btn-primary btn-sm w-full md:btn-md">{destination.title}</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <aside className="rounded-xl bg-base-200 p-4 md:p-5 lg:mt-19.5">
                <h2 className="mb-5 text-lg font-bold md:text-xl">سفرهای من</h2>
                {trips.length === 0 && (
                    <p className="text-sm text-base-content/60">هنوز سفری اضافه نشده</p>
                )}
                <div className="flex flex-col">
                    {trips.map((trip) => (<div key={trip.id} className="card bg-base-100">
                            <div className="card-body gap-4 p-4">
                                <h3 className="text-base font-bold md:text-lg">{trip.destination.title}</h3>
                                <div className="flex flex-wrap  gap-2">
                                    <span className="badge badge-secondary">{travelTypeLabels[trip.form.travelType]}</span>
                                    <span className="badge badge-info "> هزینه بلیت: {formatPrice(travelTypePrices[trip.form.travelType])} </span>
                                </div>
                                <p className="text-sm text-pretty"> <span className="font-semibold"> همراهان: </span> {trip.form.companions.join(" ، ")} </p>
                                {trip.form.extraCompanions.filter((n) => n !== "").length > 0 && (
                                <div className="text-sm text-pretty"> <span className="font-semibold">همراهان اضافه: </span>
                                    <div className="mt-1 flex flex-col gap-1">
                                        {trip.form.extraCompanions.filter((n) => n !== "").map((name, index) => (
                                                <span className="badge badge-soft" key={index}>{name}</span>
                                            ))}
                                    </div>
                                </div>
                            )}

                                <p className={`text-sm text-center mr-5 text-white font-extrabold badge ${trip.remaining < 0 ? "badge-error" : "badge-primary"}`}> بودجه باقی‌مانده: {formatPrice(trip.remaining)}</p>
                                {trip.expenses.length > 0 && (
                                    <div className="mt-1 flex flex-col gap-1 border-t border-base-300 pt-2">
                                        {trip.expenses.map((ex) => (
                                            <div key={ex.id} className="flex items-center justify-between text-sm">
                                                <span>{ex.name}</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-semibold">{formatPrice(ex.amount)}</span>
                                                    <button className="btn btn-ghost btn-xs" onClick={() => handleEditExpense(trip, ex)}>ویرایش</button>
                                                    <button className="btn btn-ghost btn-xs text-error" onClick={() => handleDeleteExpense(trip.id, ex.id)}>حذف</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {expenseTripId === trip.id && (
                                    <div className="mt-2 flex flex-col gap-2">
                                        <input type="text" className="input input-bordered input-sm w-full" placeholder="کجا رفتی / چیکار کردی" value={expenseName} onChange={(e) => setExpenseName(e.target.value)} />
                                        <input type="number" className="input input-bordered input-sm w-full" placeholder="هزینه" value={expenseAmount} onChange={(e) => setExpenseAmount(e.target.value)}/>
                                        <button className="btn btn-primary btn-sm" onClick={() => handleSubmitExpense(trip.id)}> {editingExpenseId ? "ذخیره ویرایش" : "ثبت هزینه"} </button>
                                    </div>
                                )}

                                <div className="mt-2 flex flex-wrap gap-2">
                                    <button className="btn btn-outline btn-xs md:btn-sm" onClick={() => setExpenseTripId(trip.id)}> افزودن هزینه ها  </button>
                                        <button className="btn btn-outline btn-xs md:btn-sm" onClick={() => handleed(trip)}> ویرایش </button>
                                    <button className="btn btn-error btn-xs text-white md:btn-sm" onClick={() => handleDel(trip.id)}> حذف </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </aside>
        </div>

        {select && (
            <Modal onClose={closemodal}>
                <div className="flex flex-col">
                    <h3 className="text-center text-lg  font-bold">{select.title}</h3>
                    <div className="flex flex-col gap-2">
                        <label className="label-text text-sm font-semibold">نوع سفر</label>
                        <select
                            className="select select-bordered w-full mb-2"
                            value={state.travelType || ""}
                            onChange={(e) => dispatch({ type: "SET_TRAVEL_TYPE", payload: e.target.value })}
                        >
                            <option value="" disabled>انتخاب کنید</option>
                            <option value="land">زمینی</option>
                            <option value="sea">دریایی</option>
                            <option value="air">هوایی</option>
                        </select>
                        {state.travelType && (
                            <p className="text-sm text-base-content/70">
                                هزینه بلیط: {formatPrice(travelTypePrices[state.travelType])}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="label-text text-sm font-semibold">
                            همراهان خود را از لیست زیر انتخاب کنید
                        </label>
                        <select
                            multiple
                            className="select select-auto h-20 w-full"
                            value={state.companions}
                            onChange={(e) => dispatch({type: "SET_COMPANIONS",payload: Array.from(e.target.selectedOptions, (option) => option.value), })
                            }
                        >
                            {mockCompanions.map((name) => (
                                <option key={name} value={name}>
                                    {name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col gap-2 mt-2">
                        <label className="label-text text-sm font-semibold">همراهان اضافه (اختیاری)</label>
                        <input type="text" className="input input-bordered w-full" placeholder="نام همراه ۱" value={state.extraCompanions[0]} onChange={(e) => dispatch({ type: "SET_NAME", index: 0, payload: e.target.value })}/>
                        <input type="text" className="input input-bordered w-full" placeholder="نام همراه ۲" value={state.extraCompanions[1]} onChange={(e) => dispatch({ type: "SET_NAME", index: 1, payload: e.target.value })}/>
                        <input type="text" className="input input-bordered w-full" placeholder="نام همراه ۳" value={state.extraCompanions[2]} onChange={(e) => dispatch({ type: "SET_NAME", index: 2, payload: e.target.value })}/>
                    </div>
                    <div className="flex flex-col gap-1 mt-2 mb-2">
                        <label className="label-text text-sm font-semibold">بودجه کل (تومان)</label>
                        <input type="number" className="input input-bordered w-full" placeholder="مثلا 500000" value={state.budget} onChange={(e) => dispatch({ type: "SET_BUDGET", payload: e.target.value })}/>
                    </div>
                    <button type="button" className="btn btn-primary w-full" onClick={handleAdd}>{edit ? "ذخیره تغییرات" : "افزودن به مقصد"}</button>
                </div>
            </Modal>
        )}
    </div>
);
}
export default Mytrip;