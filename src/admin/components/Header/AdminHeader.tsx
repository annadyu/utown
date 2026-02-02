import './AdminHeader.scss';

// Icons
import AdminIcon from '../../../assets/admin/icons/adminWhiteButton.svg';

const AdminHeader = () => {
  return (
    <header className="admin-header">
      <button className="admin-header__admin-button">
        <img src={AdminIcon} alt="" />
        <span>Admin</span>
      </button>
    </header>
  );
};

export default AdminHeader;
