export enum EventType {
  INFO = "INFO",
  WARN = "WARN",
  ERROR = "ERROR",
}

export type Event = {
  id: string;
  type: EventType;
  message: string;
  timestamp: number;
};
