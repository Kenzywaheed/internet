import { useState } from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useLanguage } from '../context/LanguageContext';
import { Megaphone, Edit2, Trash2, Plus } from 'lucide-react';

interface Announcement {
  id: number;
  title: string;
  description: string;
  target: string;
  date: string;
  priority: 'Urgent' | 'Important' | 'Normal';
}

const initialAnnouncements: Announcement[] = [
  { id: 1, title: 'Fall Semester Registration Deadline', description: 'Lorem ipsum dolor sit amet...', target: 'All Students', date: 'Oct 10, 2024', priority: 'Urgent' },
  { id: 2, title: 'New Visa Regulations for International Students', description: 'Lorem ipsum dolor sit amet...', target: 'International', date: 'Oct 08, 2024', priority: 'Important' },
  { id: 3, title: 'Engineering Faculty Orientation', description: 'Lorem ipsum dolor sit amet...', target: 'Engineering', date: 'Oct 05, 2024', priority: 'Normal' },
  { id: 4, title: 'Campus Wi-Fi Maintenance', description: 'Lorem ipsum dolor sit amet...', target: 'All Students', date: 'Oct 01, 2024', priority: 'Normal' },
  { id: 5, title: 'Welcome International Freshmen!', description: 'Lorem ipsum dolor sit amet...', target: 'Level 1', date: 'Sep 28, 2024', priority: 'Normal' },
];

export function Announcements(): React.ReactElement {
  const { translations } = useLanguage();
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  
  // Form state
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [targetAudience, setTargetAudience] = useState('All Students');
  const [priority, setPriority] = useState('Normal');

  const handleCreateAnnouncement = () => {
    if (!newTitle.trim()) {
      alert('Please enter a title');
      return;
    }
    const newAnnouncement: Announcement = {
      id: Date.now(),
      title: newTitle,
      description: newDescription,
      target: targetAudience,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      priority: priority as 'Urgent' | 'Important' | 'Normal',
    };
    setAnnouncements((prev) => [newAnnouncement, ...prev]);
    // Reset form
    setNewTitle('');
    setNewDescription('');
    setTargetAudience('All Students');
    setPriority('Normal');
    console.log('Created announcement:', newAnnouncement);
  };

  const handleEdit = (id: number) => {
    console.log('Edit:', id);
    alert('Edit functionality - would open a modal');
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this announcement?')) {
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-2xl font-bold text-must-text-primary">
        {translations.announcementsManagement}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Card className="lg:col-span-2 h-fit">
          <CardHeader>
            <h2 className="text-lg font-semibold text-must-text-primary flex items-center">
              <Megaphone className="w-5 h-5 mr-2 text-must-green" />
              {translations.createAnnouncement}
            </h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label={translations.title}
              placeholder="Enter announcement title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />

            <div>
              <label className="block text-sm font-medium text-must-text-primary mb-1">
                {translations.description}
              </label>
              <textarea
                className="w-full rounded-lg border border-must-border bg-must-surface text-must-text-primary px-4 py-2 focus:ring-2 focus:ring-must-green outline-none min-h-[120px] resize-y"
                placeholder="Write your announcement here..."
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-must-text-primary mb-1">
                  {translations.targetAudience}
                </label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-must-border bg-must-surface text-sm focus:ring-2 focus:ring-must-green outline-none"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                >
                  <option>All Students</option>
                  <option>By Faculty</option>
                  <option>By Country</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-must-text-primary mb-1">
                  {translations.priority}
                </label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-must-border bg-must-surface text-sm focus:ring-2 focus:ring-must-green outline-none"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option>Normal</option>
                  <option>Important</option>
                  <option>Urgent</option>
                </select>
              </div>
            </div>

            <Button className="w-full mt-4" onClick={handleCreateAnnouncement} icon={<Plus className="w-4 h-4" />}>
              {translations.publish}
            </Button>
          </CardContent>
        </Card>

        <div className="lg:col-span-3 space-y-4">
          {announcements.map((announcement) => (
            <Card
              key={announcement.id}
              className="hover:border-must-green/50 transition-colors"
            >
              <CardContent className="p-5 flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-must-text-primary">
                      {announcement.title}
                    </h3>
                    {announcement.priority === 'Urgent' && (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-red-100 text-red-700 rounded-full uppercase">
                        Urgent
                      </span>
                    )}
                    {announcement.priority === 'Important' && (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-yellow-100 text-yellow-700 rounded-full uppercase">
                        Important
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-must-text-secondary line-clamp-2">
                    {announcement.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-must-text-secondary font-medium">
                    <span className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                      {translations.target}: {announcement.target}
                    </span>
                    <span>{announcement.date}</span>
                  </div>
                </div>
                <div className="flex sm:flex-col gap-2 shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(announcement.id)}
                    icon={<Edit2 className="w-4 h-4" />}
                  >
                    {translations.edit}
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(announcement.id)}
                    icon={<Trash2 className="w-4 h-4" />}
                    className="bg-red-50 text-red-600 hover:bg-red-100 border-none dark:bg-red-900/20 dark:hover:bg-red-900/40"
                  >
                    {translations.delete}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
