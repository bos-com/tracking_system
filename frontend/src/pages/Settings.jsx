import React, { useState } from 'react';

export default function Settings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyReports: true,
    autoArchive: false,
    theme: 'light',
    language: 'en',
    timezone: 'UTC-5',
    dateFormat: 'MM/DD/YYYY'
  });

  const [saved, setSaved] = useState(false);

  function handleSave() {
    // TODO: Save to backend
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function toggleSetting(key) {
    setSettings({ ...settings, [key]: !settings[key] });
  }

  function updateSetting(key, value) {
    setSettings({ ...settings, [key]: value });
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#f8f9fa' }}>
      <header style={{ 
        background: '#fff', 
        padding: '24px 32px',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 28, color: '#1f2937', fontWeight: 700 }}>Settings</h1>
          <p style={{ margin: '6px 0 0 0', color: '#6b7280', fontSize: 14 }}>Configure your preferences and notifications</p>
        </div>
        <button
          onClick={handleSave}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            border: 'none',
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
            color: '#fff',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
            transition: 'transform 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
        >
          {saved ? '✓ Saved!' : 'Save Settings'}
        </button>
      </header>

      <div style={{ padding: 32, flex: 1, overflow: 'auto' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          
          {/* Notifications */}
          <SettingsSection title="Notifications" icon="🔔">
            <ToggleItem
              label="Email Notifications"
              description="Receive email updates about applicant activities"
              checked={settings.emailNotifications}
              onChange={() => toggleSetting('emailNotifications')}
            />
            <ToggleItem
              label="Push Notifications"
              description="Get browser notifications for important updates"
              checked={settings.pushNotifications}
              onChange={() => toggleSetting('pushNotifications')}
            />
            <ToggleItem
              label="Weekly Reports"
              description="Receive weekly summary reports via email"
              checked={settings.weeklyReports}
              onChange={() => toggleSetting('weeklyReports')}
            />
          </SettingsSection>

          {/* Data Management */}
          <SettingsSection title="Data Management" icon="💾">
            <ToggleItem
              label="Auto Archive"
              description="Automatically archive completed applications after 30 days"
              checked={settings.autoArchive}
              onChange={() => toggleSetting('autoArchive')}
            />
            <SelectItem
              label="Date Format"
              description="Choose how dates are displayed"
              value={settings.dateFormat}
              onChange={(value) => updateSetting('dateFormat', value)}
              options={[
                { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
                { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
                { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' }
              ]}
            />
          </SettingsSection>

          {/* Appearance */}
          <SettingsSection title="Appearance" icon="🎨">
            <SelectItem
              label="Theme"
              description="Choose your preferred color theme"
              value={settings.theme}
              onChange={(value) => updateSetting('theme', value)}
              options={[
                { value: 'light', label: 'Light' },
                { value: 'dark', label: 'Dark' },
                { value: 'auto', label: 'Auto (System)' }
              ]}
            />
            <SelectItem
              label="Language"
              description="Select your preferred language"
              value={settings.language}
              onChange={(value) => updateSetting('language', value)}
              options={[
                { value: 'en', label: 'English' },
                { value: 'es', label: 'Español' },
                { value: 'fr', label: 'Français' },
                { value: 'de', label: 'Deutsch' }
              ]}
            />
          </SettingsSection>

          {/* Regional */}
          <SettingsSection title="Regional Settings" icon="🌍">
            <SelectItem
              label="Timezone"
              description="Your local timezone"
              value={settings.timezone}
              onChange={(value) => updateSetting('timezone', value)}
              options={[
                { value: 'UTC-8', label: 'Pacific Time (UTC-8)' },
                { value: 'UTC-7', label: 'Mountain Time (UTC-7)' },
                { value: 'UTC-6', label: 'Central Time (UTC-6)' },
                { value: 'UTC-5', label: 'Eastern Time (UTC-5)' },
                { value: 'UTC+0', label: 'UTC' },
                { value: 'UTC+1', label: 'Central European Time (UTC+1)' }
              ]}
            />
          </SettingsSection>

          {/* Danger Zone */}
          <div style={{
            background: '#fff',
            borderRadius: 12,
            padding: 24,
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            border: '2px solid #fee2e2'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 24 }}>⚠️</span>
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#dc2626' }}>Danger Zone</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <DangerButton label="Export All Data" description="Download all your data in CSV format" />
              <DangerButton label="Clear Cache" description="Clear all cached data and preferences" />
              <DangerButton label="Delete Account" description="Permanently delete your account and all data" danger />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsSection({ title, icon, children }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 12,
      padding: 24,
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <span style={{ fontSize: 24 }}>{icon}</span>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#1f2937' }}>{title}</h3>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {children}
      </div>
    </div>
  );
}

function ToggleItem({ label, description, checked, onChange }) {
  return (
    <div style={{ 
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 0',
      borderBottom: '1px solid #f3f4f6'
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2937', marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 13, color: '#6b7280' }}>{description}</div>
      </div>
      <label style={{ 
        position: 'relative',
        display: 'inline-block',
        width: 52,
        height: 28,
        cursor: 'pointer'
      }}>
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          style={{ opacity: 0, width: 0, height: 0 }}
        />
        <span style={{
          position: 'absolute',
          cursor: 'pointer',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: checked ? '#10b981' : '#cbd5e1',
          transition: '0.3s',
          borderRadius: 28
        }}>
          <span style={{
            position: 'absolute',
            content: '',
            height: 20,
            width: 20,
            left: checked ? 28 : 4,
            bottom: 4,
            background: '#fff',
            transition: '0.3s',
            borderRadius: '50%'
          }}></span>
        </span>
      </label>
    </div>
  );
}

function SelectItem({ label, description, value, onChange, options }) {
  return (
    <div style={{ 
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 0',
      borderBottom: '1px solid #f3f4f6'
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2937', marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 13, color: '#6b7280' }}>{description}</div>
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          padding: '8px 12px',
          border: '2px solid #e5e7eb',
          borderRadius: 8,
          fontSize: 14,
          fontWeight: 600,
          color: '#1f2937',
          cursor: 'pointer',
          outline: 'none',
          background: '#fff',
          minWidth: 180
        }}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

function DangerButton({ label, description, danger }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 12,
      background: '#fef2f2',
      borderRadius: 8
    }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: danger ? '#dc2626' : '#1f2937', marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 12, color: '#6b7280' }}>{description}</div>
      </div>
      <button
        style={{
          padding: '8px 16px',
          background: danger ? '#dc2626' : '#6b7280',
          border: 'none',
          borderRadius: 6,
          fontSize: 13,
          fontWeight: 600,
          color: '#fff',
          cursor: 'pointer',
          transition: 'transform 0.2s'
        }}
        onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
        onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
      >
        {danger ? 'Delete' : 'Execute'}
      </button>
    </div>
  );
}
