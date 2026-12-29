import React, { useState, useEffect, useRef } from 'react';
import { X, Camera, Trash2, Check } from 'lucide-react';
import './ProfilePanel.css';

const STATUS_OPTIONS = ['Online', 'Away', 'Busy', 'Offline'];

export function getInitials(name) {
  const cleaned = (name || '').trim();
  if (!cleaned) return 'U';
  const parts = cleaned.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Resize uploaded image to a compact square/portrait data URL so it fits safely in localStorage
function resizeImageToDataUrl(file, maxSize = 220) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function ProfilePanel({
  isOpen,
  profile,
  onSave,
  onClose,
}) {
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});
  const [saveMessage, setSaveMessage] = useState('');
  const fileInputRef = useRef(null);

  // Sync draft form whenever the panel opens
  useEffect(() => {
    if (isOpen) {
      setForm(profile);
      setErrors({});
      setSaveMessage('');
    }
  }, [isOpen, profile]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaveMessage('');
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handlePhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        avatar: 'Please select a valid image file (PNG, JPG, or WebP).',
      }));
      return;
    }

    try {
      const resized = await resizeImageToDataUrl(file);
      setForm((prev) => ({ ...prev, avatar: resized }));
      setErrors((prev) => ({ ...prev, avatar: '' }));
      setSaveMessage('');
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        avatar: err.message || 'Unable to process image.',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Full name is required.';
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSaveMessage('');
      return;
    }

    const cleanedProfile = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      username: form.username.trim(),
      bio: form.bio.trim(),
      phone: form.phone.trim(),
    };

    const savedOk = onSave(cleanedProfile);
    if (savedOk) {
      setSaveMessage('Profile updated successfully!');
    } else {
      setErrors({
        avatar: 'Could not save to localStorage (image may be too large).',
      });
    }
  };

  const initials = getInitials(form.name);

  return (
    <div
      className="profile-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-panel-title"
    >
      <div className="profile-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="profile-header">
          <div>
            <h2 id="profile-panel-title" className="profile-title">
              My Profile.
            </h2>
            <span className="profile-handwritten">Make it yours!</span>
          </div>
          <button
            type="button"
            className="btn-icon-minimal"
            onClick={onClose}
            aria-label="Close profile panel"
          >
            <X size={19} />
          </button>
        </div>

        {/* Form */}
        <form className="profile-form" onSubmit={handleSubmit} noValidate>
          <div className="profile-scroll-body">
            {/* Avatar Section */}
            <div className="profile-photo-section">
              <div className="profile-avatar-wrap">
                {form.avatar ? (
                  <img
                    src={form.avatar}
                    alt={form.name || 'Profile avatar'}
                    className="profile-avatar-img"
                  />
                ) : (
                  <div className="profile-avatar-fallback">{initials}</div>
                )}

                <button
                  type="button"
                  className="profile-camera-badge"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Upload profile photo"
                  title="Change photo"
                >
                  <Camera size={14} />
                </button>
              </div>

              <div className="profile-photo-actions">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="visually-hidden"
                  onChange={handlePhotoSelect}
                />
                <button
                  type="button"
                  className="btn-photo-change"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Change photo
                </button>
                {form.avatar && (
                  <button
                    type="button"
                    className="btn-photo-remove"
                    onClick={() => handleChange('avatar', '')}
                  >
                    <Trash2 size={13} />
                    <span>Remove photo</span>
                  </button>
                )}
              </div>
              {errors.avatar && (
                <p className="field-error">{errors.avatar}</p>
              )}
            </div>

            {/* Input Fields */}
            <div className="profile-fields-grid">
              <div className="profile-field">
                <label htmlFor="profile-name">
                  Full Name <span className="required-mark">*</span>
                </label>
                <input
                  id="profile-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>

              <div className="profile-field">
                <label htmlFor="profile-username">Username</label>
                <input
                  id="profile-username"
                  type="text"
                  placeholder="Choose a username"
                  value={form.username}
                  onChange={(e) => handleChange('username', e.target.value)}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-email">Email Address</label>
                <input
                  id="profile-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
                {errors.email && <p className="field-error">{errors.email}</p>}
              </div>

              <div className="profile-field">
                <label htmlFor="profile-phone">Phone Number (optional)</label>
                <input
                  id="profile-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                />
              </div>

              <div className="profile-field">
                <label htmlFor="profile-status">Status</label>
                <select
                  id="profile-status"
                  value={form.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="profile-field profile-field-full">
                <label htmlFor="profile-bio">Bio / About Me</label>
                <textarea
                  id="profile-bio"
                  rows={3}
                  placeholder="Tell us a little about yourself..."
                  value={form.bio}
                  onChange={(e) => handleChange('bio', e.target.value)}
                />
              </div>
            </div>

            {saveMessage && (
              <div className="profile-success-banner" role="status">
                <Check size={15} strokeWidth={2.5} />
                <span>{saveMessage}</span>
              </div>
            )}
          </div>

          {/* Footer Buttons */}
          <div className="profile-footer">
            <button
              type="button"
              className="btn-profile-cancel"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn-profile-save">
              <Check size={16} strokeWidth={2.4} />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
