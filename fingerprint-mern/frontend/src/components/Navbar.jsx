import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>🔐 Fingerprint System</h1>
      <div style={styles.links}>
        <Link to="/"         style={styles.link}>📋 Attendance</Link>
        <Link to="/register" style={styles.link}>➕ Register User</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav   : { display:'flex', justifyContent:'space-between', alignItems:'center',
            background:'#16213e', padding:'15px 30px' },
  logo  : { color:'#00d4ff', fontSize:'20px' },
  links : { display:'flex', gap:'20px' },
  link  : { color:'white', textDecoration:'none', fontSize:'15px' }
};