import { useState } from "react";

function searchTickets(ticket){
    ticket.filter((val,i,arr)=>{

        if(val[2] == true){
            return val
        }

    })
    // return ()
}
function TicketsDisplay(tickets){
    let pages = useState(1);
    let ticket = tickets.forEach(element => {
        searchTickets(element)
    });
    return (
        <>
            <div>

                {
                    ticket
                }

            </div>
        </>
    )
}
export default TicketsDisplay;