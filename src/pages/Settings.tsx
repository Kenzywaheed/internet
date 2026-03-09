import { useState, useRef } from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';
import {
  User,
  Bell,
  Globe,
  Monitor,
  Shield,
  Upload,
} from 'lucide-react';

interface ProfileData {
  fullName: string;
  email: string;
  phone: string;
  role: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  smsAlerts: boolean;
  pushNotifications: boolean;
}

export function Settings(): React.ReactElement {
  const { translations, language, setLanguage } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Profile state
  const [profile, setProfile] = useState<ProfileData>({
    fullName: 'Advisor Name',
    email: 'advisor@must.edu.eg',
    phone: '+20 123 456 7890',
    role: 'International Student Advisor',
  });

  // Avatar state
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // Notification state
  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    smsAlerts: false,
    pushNotifications: true,
  });

  // Language state
  const [systemLanguage, setSystemLanguage] = useState(language);
  const [fontSize, setFontSize] = useState('md');

  // Password state
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  // Handle avatar selection
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      // Validate file size (max 800KB)
      if (file.size > 800 * 1024) {
        alert('File size must be less than 800KB');
        return;
      }
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle profile changes
  const handleProfileChange = (field: keyof ProfileData, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  // Handle notification toggle
  const handleNotificationToggle = (key: keyof NotificationSettings) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Handle language change
  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value as 'en' | 'ar';
    setSystemLanguage(newLang);
    setLanguage(newLang);
  };

  // Handle password changes
  const handlePasswordChange = (field: keyof typeof passwords, value: string) => {
    setPasswords((prev) => ({ ...prev, [field]: value }));
  };

  // Handle save
  const handleSave = () => {
    console.log('Saving settings:', { profile, notifications, systemLanguage, fontSize, passwords });
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto pb-12">
      <h1 className="text-2xl font-bold text-must-text-primary">{translations.settings}</h1>

      <div className="space-y-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <User className="w-5 h-5 text-must-navy dark:text-white" />
            <h2 className="text-lg font-semibold text-must-text-primary">
              {translations.profileSettings}
            </h2>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-must-navy text-white flex items-center justify-center text-2xl font-bold border-4 border-slate-100 dark:border-slate-800 overflow-hidden">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <span>AD</span>
                )}
              </div>
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mb-2"
                  onClick={handleAvatarClick}
                  icon={<Upload className="w-4 h-4" />}
                >
                  {translations.uploadNewAvatar}
                </Button>
                <p className="text-xs text-must-text-secondary">
                  JPG, GIF or PNG. Max size of 800K
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label={translations.fullNameLabel}
                value={profile.fullName}
                onChange={(e) => handleProfileChange('fullName', e.target.value)}
              />
              <Input
                label={translations.emailAddress}
                type="email"
                value={profile.email}
                onChange={(e) => handleProfileChange('email', e.target.value)}
              />
              <Input
                label={translations.phoneNumber}
                value={profile.phone}
                onChange={(e) => handleProfileChange('phone', e.target.value)}
              />
              <Input
                label={translations.role}
                value={profile.role}
                disabled
              />
            </div>
          </CardContent>
        </Card>

        {/* Notification Preferences */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <Bell className="w-5 h-5 text-must-navy" />
            <h2 className="text-lg font-semibold text-must-text-primary">
              {translations.notificationPreferences}
            </h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-must-border">
              <div>
                <h3 className="text-sm font-medium text-must-text-primary">
                  {translations.emailNotifications}
                </h3>
                <p className="text-xs text-must-text-secondary">
                  {translations.emailNotificationsDesc}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={notifications.emailNotifications}
                  onChange={() => handleNotificationToggle('emailNotifications')}
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-must-green"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-must-border">
              <div>
                <h3 className="text-sm font-medium text-must-text-primary">
                  {translations.smsAlerts}
                </h3>
                <p className="text-xs text-must-text-secondary">
                  {translations.smsAlertsDesc}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={notifications.smsAlerts}
                  onChange={() => handleNotificationToggle('smsAlerts')}
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-must-green"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h3 className="text-sm font-medium text-must-text-primary">
                  {translations.pushNotifications}
                </h3>
                <p className="text-xs text-must-text-secondary">
                  {translations.pushNotificationsDesc}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={notifications.pushNotifications}
                  onChange={() => handleNotificationToggle('pushNotifications')}
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-must-green"></div>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Language & Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
              <Globe className="w-5 h-5 text-must-navy" />
              <h2 className="text-lg font-semibold text-must-text-primary">
                {translations.language}
              </h2>
            </CardHeader>
            <CardContent>
              <label className="block text-sm font-medium text-must-text-primary mb-2">
                {translations.systemLanguage}
              </label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-must-border bg-must-surface text-sm focus:ring-2 focus:ring-must-green outline-none"
                value={systemLanguage}
                onChange={handleLanguageChange}
              >
                <option value="en">English (US)</option>
                <option value="ar">Arabic (العربية)</option>
              </select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center gap-2">
              <Monitor className="w-5 h-5 text-must-navy" />
              <h2 className="text-lg font-semibold text-must-text-primary">
                {translations.display}
              </h2>
            </CardHeader>
            <CardContent>
              <label className="block text-sm font-medium text-must-text-primary mb-2">
                {translations.fontSize}
              </label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-must-border bg-must-surface text-sm focus:ring-2 focus:ring-must-green outline-none"
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
              >
                <option value="sm">Small</option>
                <option value="md">Medium (Default)</option>
                <option value="lg">Large</option>
              </select>
            </CardContent>
          </Card>
        </div>

        {/* Security */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-2">
            <Shield className="w-5 h-5 text-must-navy" />
            <h2 className="text-lg font-semibold text-must-text-primary">
              {translations.security}
            </h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label={translations.currentPassword}
                type="password"
                placeholder="••••••••"
                value={passwords.current}
                onChange={(e) => handlePasswordChange('current', e.target.value)}
              />
              <div className="hidden md:block"></div>
              <Input
                label={translations.newPassword}
                type="password"
                placeholder="••••••••"
                value={passwords.new}
                onChange={(e) => handlePasswordChange('new', e.target.value)}
              />
              <Input
                label={translations.confirmNewPassword}
                type="password"
                placeholder="••••••••"
                value={passwords.confirm}
                onChange={(e) => handlePasswordChange('confirm', e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end pt-4">
          <Button size="lg" onClick={handleSave}>
            {translations.saveAllChanges}
          </Button>
        </div>
      </div>
    </div>
  );
}
