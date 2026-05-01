import { API_URL } from "../config/api"
import type { Event } from "../types/event";


export const getEvents = async (): Promise<Event[]>  => {
  const resp = await fetch(API_URL);

  if (!resp.ok) {
    throw new Error(`Failed to fetch events: ${resp.status}`);
  }

    return resp.json();
}

export const createEvents = async ({type, message}: {type: string, message: string}): Promise<Event>  => {
  const resp = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json' 
    },
    body: JSON.stringify({
      type,
      message
    })
  }) 

  // throw new Error("something bad happened")
  if (!resp.ok) {
    throw new Error(`Failed to create event: ${resp.status}`);
  }

  return resp.json();
}
