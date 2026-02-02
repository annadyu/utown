import './AdminPageHeader.scss';
import AdminFilters from '../Filters/AdminFilters';

interface AdminPageHeaderProps {
  title: string;
  breadcrumbs: string[];
  hideFilters?: boolean;
}

const AdminPageHeader = ({
  title,
  breadcrumbs,
  hideFilters = false,
}: AdminPageHeaderProps) => {
  return (
    <div className="admin-page-header">
      {/* ROW 1 */}
      <div className="admin-page-header__row">
        {/* LEFT */}
        <div className="admin-page-header__left">
          <h2 className="admin-page-header__title">{title}</h2>
        </div>

        {/* RIGHT */}
        {!hideFilters && (
          <div className="admin-page-header__right">
            <AdminFilters variant="search" />
          </div>
        )}
      </div>

      {/* ROW 2 */}
      <div className="admin-page-header__row">
        {/* LEFT */}
        <div className="admin-page-header__left">
          <div className="admin-page-header__breadcrumbs">
            {breadcrumbs.map((item, index) => (
              <span key={index}>
                <span
                  className={
                    index < breadcrumbs.length - 1
                      ? 'breadcrumb breadcrumb--link'
                      : 'breadcrumb breadcrumb--current'
                  }
                >
                  {item}
                </span>
                {index < breadcrumbs.length - 1 && (
                  <span className="breadcrumb__separator"> / </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        {!hideFilters && (
          <div className="admin-page-header__right">
            <AdminFilters variant="controls" />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPageHeader;
