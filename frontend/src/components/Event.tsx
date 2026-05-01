import type { Event as EventProps } from "../types/event"

export const Event = ({id, type, message, timestamp} : EventProps) => {
  
  return (
    <li style={{backgroundColor: "lightblue", margin: 6, padding: 12}}>
      <div> 
        Id: {id}
      </div>
      <div> 
        Type: {type}
      </div>
      <div> 
        Message: {message}
      </div>
      <div> 
        Timestamp: {new Date(timestamp).toLocaleString()}
      </div>
    </li>
  )
}
