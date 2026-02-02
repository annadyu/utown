import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './AdminSidebar.scss';

// Icons
import UTownLogo from '../../../assets/admin/icons/UTownLogo.svg';
import FilterArrow from '../../../assets/admin/icons/filterBlackArrow.svg';
import AddIcon from '../../../assets/admin/icons/addBlackButton.svg';
import SettingsIcon from '../../../assets/admin/icons/settings.svg';

const AdminSidebar = () => {
  const [openAdd, setOpenAdd] = useState(false);
  const navigate = useNavigate();

  const handleAddNavigate = (path: string) => {
    setOpenAdd(false);
    navigate(path);
  };

  return (
    <aside className="admin-sidebar">
      {/* Logo */}
      <div className="admin-sidebar__logo">
        <img src={UTownLogo} alt="UTown logo" />
      </div>

      {/* Divider */}
      <div className="admin-sidebar__divider" />

      {/* USERS section */}
      <div className="admin-sidebar__section">
        <div className="admin-sidebar__section-title">
          <img src={FilterArrow} alt="" />
          <span>Users</span>
        </div>

        <nav className="admin-sidebar__nav">
          <NavLink
            to="/admin/clients"
            className={({ isActive }) =>
              `admin-sidebar__link${isActive ? ' active' : ''}`
            }
          >
            Clients
          </NavLink>
          <NavLink
            to="/admin/establishments"
            className={({ isActive }) =>
              `admin-sidebar__link${isActive ? ' active' : ''}`
            }
          >
            Establishments
          </NavLink>
          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `admin-sidebar__link${isActive ? ' active' : ''}`
            }
          >
            Orders
          </NavLink>
        </nav>
      </div>

      {/* Divider */}
      <div className="admin-sidebar__divider admin-sidebar__divider--short" />

      {/* APP section */}
      <div className="admin-sidebar__section">
        <div className="admin-sidebar__section-title">
          <img src={FilterArrow} alt="" />
          <span>App</span>
        </div>

        <nav className="admin-sidebar__nav">
          <NavLink
            to="/admin/services"
            className={({ isActive }) =>
              `admin-sidebar__link${isActive ? ' active' : ''}`
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/admin/vacancies"
            className={({ isActive }) =>
              `admin-sidebar__link${isActive ? ' active' : ''}`
            }
          >
            Vacancies
          </NavLink>
        </nav>
      </div>

      {/* Add button */}
      <div className="admin-sidebar__add-wrapper">
        <button
          className="admin-sidebar__add-button"
          onClick={() => setOpenAdd((prev: boolean) => !prev)}
        >
          <img src={AddIcon} alt="" />
          <span>Add</span>
        </button>

        {openAdd && (
          <div className="admin-sidebar__add-dropdown">
            <button onClick={() => handleAddNavigate('/admin/clients/add')}>
              Client
            </button>
            <button disabled>Establishment</button>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="admin-sidebar__divider" />

      {/* Settings */}
      <button className="admin-sidebar__settings">
        <img src={SettingsIcon} alt="Settings" />
      </button>
    </aside>
  );
};

export default AdminSidebar;
