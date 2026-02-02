import './AdminViewModal.scss';
import IconX from '../../../assets/admin/icons/Icon-X.svg';
import ArrowRight from '../../../assets/admin/icons/arrowRight.svg';

export interface FieldConfig<TData> {
  label: string;
  key: keyof TData;
  mapper?: (value: TData[keyof TData]) => string;
}

interface AdminViewModalProps<TData extends { id: number }> {
  isOpen: boolean;
  onClose: () => void;
  data: TData | null;
  fields: FieldConfig<TData>[];
  avatarKey?: keyof TData;
  onEdit?: (id: number) => void;
}

function AdminViewModal<TData extends { id: number }>({
  isOpen,
  onClose,
  data,
  fields,
  avatarKey,
  onEdit,
}: AdminViewModalProps<TData>) {
  if (!isOpen || !data) return null;

  const avatarUrl = avatarKey ? (data[avatarKey] as string | null) : null;

  return (
    <div className="admin-modal-overlay">
      <div className="admin-modal">
        {/* close */}
        <button className="admin-modal__close" onClick={onClose}>
          <img src={IconX} alt="close" />
        </button>

        {/* AVATAR BLOCK */}
        <div className="admin-modal__avatar-wrapper">
          <div className="admin-modal__avatar-box">
            {avatarUrl ? (
              <img src={avatarUrl} alt="avatar" />
            ) : (
              <span className="admin-modal__no-image">No image</span>
            )}
          </div>

          {/* EDIT BUTTON*/}
          {onEdit && (
            <button
              className="admin-modal__edit"
              onClick={() => onEdit(data.id)}
            >
              <span>Edit account</span>
              <img src={ArrowRight} alt="edit" />
            </button>
          )}
        </div>

        {/* CONTENT */}
        <div className="admin-modal__content">
          {/* LEFT*/}
          <div className="admin-modal__left">
            <h2 className="admin-modal__title">
              {String(data[fields[0].key] ?? '')}
            </h2>
          </div>

          {/* RIGHT*/}
          <div className="admin-modal__right">
            {fields.slice(1).map(field => (
              <div key={String(field.key)} className="admin-modal__field">
                <span className="admin-modal__label">{field.label}</span>
                <span className="admin-modal__value">
                  {field.mapper
                    ? field.mapper(data[field.key])
                    : String(data[field.key] ?? '-')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminViewModal;
