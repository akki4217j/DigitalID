import { useState } from 'react';
import axios from 'axios';

export default function RegisterUser() {
  const [form, setForm]       = useState({ name:'', email:'', esp32_id:'', fingerprint_id:'' });
  const [message, setMessage] = useState('');
  const [error, setError]     = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setMessage(''); setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/users/register', {
        ...form,
        fingerprint_id: parseInt(form.fingerprint_id)
      });
      setMessage(res.data.message);
      setForm({ name:'', email:'', esp32_id:'', fingerprint_id:'' });
    } catch (err) {
      setError(err.response?.data?.message || '❌ Error registering user!');
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>➕ Register New User</h2>

      {message && <p style={styles.success}>{message}</p>}
      {error   && <p style={styles.error}>{error}</p>}

      <div style={styles.form}>
        <input style={styles.input} name="name"           placeholder="Full Name"
               value={form.name}           onChange={handleChange} />
        <input style={styles.input} name="email"          placeholder="Email"
               value={form.email}          onChange={handleChange} />
        <input style={styles.input} name="esp32_id"       placeholder="ESP32 Unique ID"
               value={form.esp32_id}       onChange={handleChange} />
        <input style={styles.input} name="fingerprint_id" placeholder="Fingerprint ID (1-127)"
               value={form.fingerprint_id} onChange={handleChange} type="number" />

        <button style={styles.button} onClick={handleSubmit}>
          💾 Register User
        </button>
      </div>
    </div>
  );
}

const styles = {
  container : { padding:'40px', maxWidth:'500px', margin:'0 auto' },
  title     : { color:'#00d4ff', marginBottom:'20px' },
  form      : { display:'flex', flexDirection:'column', gap:'15px' },
  input     : { padding:'12px', borderRadius:'8px', border:'1px solid #333',
                background:'#16213e', color:'white', fontSize:'15px' },
  button    : { padding:'12px', background:'#00d4ff', color:'#000',
                border:'none', borderRadius:'8px', fontSize:'16px',
                fontWeight:'bold', cursor:'pointer' },
  success   : { color:'#00ff88', marginBottom:'10px' },
  error     : { color:'#ff4444', marginBottom:'10px' }
};