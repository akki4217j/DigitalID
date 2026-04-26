import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Attendance() {
  const [logs,  setLogs]  = useState([]);
  const [stats, setStats] = useState({ total:0, success:0, failed:0 });

  const fetchData = async () => {
    try {
      const [logsRes, statsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/attendance'),
        axios.get('http://localhost:5000/api/attendance/stats')
      ]);
      setLogs(logsRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  // Auto refresh every 3 seconds
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📋 Attendance Dashboard</h2>
      <p style={styles.subtitle}>🔄 Auto refreshes every 3 seconds</p>

      {/* Stats Cards */}
      <div style={styles.cards}>
        <div style={{...styles.card, ...styles.total}}>
          <h2>{stats.total}</h2>
          <p>Total Scans</p>
        </div>
        <div style={{...styles.card, ...styles.success}}>
          <h2>{stats.success}</h2>
          <p>✅ Successful</p>
        </div>
        <div style={{...styles.card, ...styles.failed}}>
          <h2>{stats.failed}</h2>
          <p>❌ Failed</p>
        </div>
      </div>

      {/* Attendance Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            {['Time','Name','ESP32 ID','FP ID','Confidence','Status'].map(h => (
              <th key={h} style={styles.th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {logs.length === 0 ? (
            <tr><td colSpan="6" style={styles.empty}>No scans yet...</td></tr>
          ) : (
            logs.map((log) => (
              <tr key={log._id}>
                <td style={styles.td}>{new Date(log.scanned_at).toLocaleString()}</td>
                <td style={styles.td}>{log.name || '—'}</td>
                <td style={styles.td}>{log.esp32_id}</td>
                <td style={styles.td}>#{log.fingerprint_id}</td>
                <td style={styles.td}>{log.confidence}</td>
                <td style={styles.td}>
                  <span style={log.status === 'success' ? styles.badgeSuccess : styles.badgeFailed}>
                    {log.status.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container    : { padding:'30px', background:'#1a1a2e', minHeight:'100vh' },
  title        : { color:'#00d4ff', marginBottom:'5px' },
  subtitle     : { color:'#555', marginBottom:'20px', fontSize:'13px' },
  cards        : { display:'flex', gap:'15px', marginBottom:'25px' },
  card         : { flex:1, background:'#16213e', borderRadius:'10px',
                   padding:'20px', textAlign:'center' },
  total        : { color:'#00d4ff' },
  success      : { color:'#00ff88' },
  failed       : { color:'#ff4444' },
  table        : { width:'100%', borderCollapse:'collapse', background:'#16213e',
                   borderRadius:'10px', overflow:'hidden' },
  th           : { background:'#0f3460', padding:'14px', textAlign:'left', color:'#00d4ff' },
  td           : { padding:'12px 14px', borderBottom:'1px solid #222', color:'white' },
  empty        : { padding:'20px', textAlign:'center', color:'#888' },
  badgeSuccess : { background:'#00ff8822', color:'#00ff88', padding:'4px 12px',
                   borderRadius:'20px', fontWeight:'bold', fontSize:'13px' },
  badgeFailed  : { background:'#ff444422', color:'#ff4444', padding:'4px 12px',
                   borderRadius:'20px', fontWeight:'bold', fontSize:'13px' }
};