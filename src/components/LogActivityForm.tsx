import { useState } from 'react';
import './LogActivityForm.css';


interface LogFormProps {
  onAddActivity: (type: string, duration: number) => void;
}

const LogActivityForm = ({ onAddActivity }: LogFormProps) => {
  const [type, setType] = useState('Streaming');
  const [duration, setDuration] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (duration <= 0) return alert("Please enter a valid duration");
    
    onAddActivity(type, duration); // Call the parent's function!
    setDuration(0); // Reset the form
  };


  return (
    <form className="log-form" onSubmit={handleSubmit}>
      <h3>Manual Activity Log</h3>
      
      <div className="form-group">
        <label>Activity Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="Streaming">Streaming (Video)</option>
          <option value="Music">Music Streaming</option>
          <option value="Email">Email</option>
          <option value="Communication">Communication</option>
          <option value="Browsing">Browsing</option>
        </select>
      </div>

      <div className="form-group">
        <label>Duration (minutes)</label>
        <input 
          type="number" 
          value={duration} 
          onChange={(e) => setDuration(Number(e.target.value))} 
          placeholder="e.g. 60"
        />
      </div>

      <button type="submit" className="submit-btn">Log Activity</button>
    </form>
  );
};

export default LogActivityForm;