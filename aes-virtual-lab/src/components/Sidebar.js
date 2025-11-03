import React from 'react';
import { NavLink } from 'react-router-dom';
import { Key, Lock, Unlock } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">AES Virtual Lab</div>
      <nav>
        <NavLink to="/" end className={({isActive}) => `nav-item ${isActive? 'active':''}`}>
          <Key size={16} />
          <span>Key Generation</span>
        </NavLink>
        <NavLink to="/encrypt" className={({isActive}) => `nav-item ${isActive? 'active':''}`}>
          <Lock size={16} />
          <span>Encryption</span>
        </NavLink>
        <NavLink to="/decrypt" className={({isActive}) => `nav-item ${isActive? 'active':''}`}>
          <Unlock size={16} />
          <span>Decryption</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
