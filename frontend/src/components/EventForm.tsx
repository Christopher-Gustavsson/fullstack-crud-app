import { useState } from 'react';
import type { Event } from '../types/event';
import { EventType } from '../types/event';
// import { API_URL } from "../config/api"
import { createEvents } from '../api/events';

type EventForm = Pick<Event, 'type' | 'message'>;

interface EventFormProps {
  fetchEvents: () => Promise<void>;
}

export const EventForm = ({ fetchEvents }: EventFormProps) => {
  const [type, setType] = useState<EventType>(EventType.INFO);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      setIsError(false);
      // const resp = await fetch(API_URL, {
      //     method: 'POST',
      //     headers: {
      //       'Content-Type': 'application/json'
      //     },
      //     body: JSON.stringify({
      //       type,
      //       message
      //     })
      //   })

      // if (!resp.ok) {
      //   throw new Error(`Error creating event: ${resp.status}`);
      // }

      await createEvents({ type, message });

      fetchEvents();
      setMessage('');
      setType(EventType.INFO);
    } catch (error) {
      console.log('Error:', error);
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: 'lightgrey',
        width: 300,
        padding: '12px 6px',
        margin: '12px 0px',
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <div>
          <label>
            Type:
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value as EventType);
              }}
            >
              <option value={EventType.INFO}>INFO</option>
              <option value={EventType.WARN}>WARN</option>
              <option value={EventType.ERROR}>ERROR</option>
            </select>
          </label>
        </div>
        <div>
          <label>
            Message:
            <input
              value={message}
              type="text"
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
        </div>
        {isSubmitting && <div>Submitting...</div>}
        {isError && <div style={{ color: 'red' }}>There was an error</div>}
        <button type="submit" disabled={isSubmitting || !type}>
          Create
        </button>
      </form>
    </div>
  );
};
