function Tickets(tickets){
    let filteredTickets = tickets.filter((val,i,arr)=>{
        if(val[2] == true){
            return val[1];
        }
    })
    return (
        <>
            <ol>

                {filteredTickets.forEach((val,i,arr)=>{
                    return (
                        
                <li>
                    {val}
                </li>


                    )
                })}


            </ol>
        </>
    )
}
export default Tickets;