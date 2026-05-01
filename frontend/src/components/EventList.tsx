import { useEffect, useState } from "react";
import { Event } from "./Event";
import { EventType } from "../types/event";
import type { Event as EventProps } from "../types/event";
import { EventForm } from "./EventForm";
import { API_URL } from "../config/api";
import { getEvents } from "../api/events";




export const EventList = () => {
  const [events, setEvents] = useState<EventProps[]>([]);
  const [typeFilter, setTypeFilter] = useState<EventType | "ALL">("ALL")
  const [search, setSearch] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isError, setIsError] = useState(false)

  const fetchEvents = async () => {
    try {
      setIsLoading(true)
      setIsError(false)
      
      // const resp = await fetch(API_URL);
      // if(!resp.ok){
        //   throw new Error(`There was an error fetching the events: ${resp.status}`);
        // }
        
      // const data = await resp.json();

      const data = await getEvents();
      setEvents(data);
    } catch (error) {
      setIsError(true)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  // const filteredEventsOld = typeFilter === "ALL" ? events.filter(event => event.message.toLowerCase().includes(search.toLowerCase())) : events.filter(event => event.message.toLowerCase().includes(search.toLowerCase())).filter(event => event.type === typeFilter)

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.message
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      typeFilter === "ALL" || event.type === typeFilter;

    return matchesSearch && matchesType;
  });

  const renderContent = () => {
    if(isError){
      return (
        <div> There was an error loading the events 
          <div>
            <button onClick={fetchEvents}>Try again</button>
          </div>
        </div>
      )
    }

    if (isLoading){
      return <div>Loading...</div>
    }

    if (filteredEvents.length === 0) {
      return <div>No events found</div>
    }

    return (
      <ul style={{listStyle: "none"}}>
          {filteredEvents.map(({id, type, message, timestamp}) => 
            <Event key={id} id={id} type={type} message={message} timestamp={timestamp}/>
          )}
      </ul>
    )
  }

  return (
    <div>
      <EventForm fetchEvents={fetchEvents}/>

      <div>
        Search: 
        <input name="search" value={search} onChange={(e) => setSearch(e.target.value)}/>
      </div>

      <div>
        Event type:
        <select value={typeFilter} onChange={(e) => {setTypeFilter(e.target.value as EventType | "ALL")}}>
          <option value="ALL">ALL</option>
          <option value={EventType.INFO}>INFO</option>
          <option value={EventType.WARN}>WARN</option>
          <option value={EventType.ERROR}>ERROR</option>
        </select>
      </div>

      <div>
        Events:
        {renderContent()}
      </div>
    </div>)
}
