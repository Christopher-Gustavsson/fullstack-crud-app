import { Router } from "express";
import { v4 as uuidv4 } from "uuid";

const router = Router();

enum EventType {
  INFO = "INFO",
  WARN = "WARN",
  ERROR = "ERROR"
}

type Event = {
  id: string,
  type: EventType,
  message: string,
  timestamp: number,
};

const events: Event[]  = [
  {
    id: uuidv4(),
    type: EventType.INFO,
    message: "System started",
    timestamp: Date.now()
  },
  {
    id: uuidv4(),
    type: EventType.INFO,
    message: "Database started",
    timestamp: Date.now()
  },
  {
    id: uuidv4(),
    type: EventType.WARN,
    message: "Missing database credentials",
    timestamp: Date.now()
  },
  {
    id: uuidv4(),
    type: EventType.ERROR,
    message: "System error",
    timestamp: Date.now()
  },
];

const validTypes = Object.values(EventType)


router.get("/", (req, res) => {

  const { type, search } = req.query;
    const normalizedType = typeof type === "string" ? type.toUpperCase() : type;

  let result = [...events]

  
  if(normalizedType){
    if(!validTypes.includes(normalizedType as EventType)){
      return res.status(400).json({error: "Invalid type"})
    }
    result = result.filter(event => event.type === normalizedType)
  }
  
  if(search && typeof search === "string"){
    result = result.filter(event => event.message.toLowerCase().includes(search.toLowerCase()))
  }
  // return res.status(400).json({error: "Forced Error"});

  const sortedResult = result.sort((a, b) => b.timestamp - a.timestamp);

  res.json(sortedResult)
});

router.post("/", (req, res)=> {
  const { type, message } = req.body || {}

  const normalizedType = typeof type === "string" ? type.toUpperCase() : type;

  if(!type || !message){
    return res.status(400).json({error: "Missing fields"});
  }
  
  if(!validTypes.includes(normalizedType as EventType)){
    return res.status(400).json({error: "Invalid type"})
  }

  if(typeof message !== "string" || message.trim() === ""){
    return res.status(400).json({error: "Message cannot be empty"})
  }

  const newEvent: Event = {
    id: uuidv4(),
    type: normalizedType as EventType,
    message,
    timestamp: Date.now()
  };

  events.unshift(newEvent)

  res.status(201).json(newEvent)
})


export default router;
