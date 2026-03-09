import { useState, useRef } from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';
import { UploadCloud, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export function Schedules(): React.ReactElement {
  const { translations } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Generate calendar dates
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    const days: (number | null)[] = [];
    
    // Add empty slots for days before the first day
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  };

  const calendarDays = getDaysInMonth(currentMonth);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('Uploaded schedule:', file.name);
      alert(`Schedule "${file.name}" uploaded successfully!`);
    }
  };

  const handlePublish = () => {
    if (!selectedFaculty || !selectedLevel) {
      alert('Please select both faculty and level');
      return;
    }
    console.log('Publishing schedule for:', selectedFaculty, selectedLevel);
    alert('Schedule published successfully!');
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const monthYear = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Sample events
  const events: Record<number, string[]> = {
    12: ['Midterm Exams'],
    18: ['CS101 Lecture'],
    25: ['Registration Deadline'],
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-2xl font-bold text-must-text-primary">
        {translations.schedulesManagement}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <h2 className="text-lg font-semibold text-must-text-primary">
              {translations.uploadSchedule}
            </h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div 
              className="border-2 border-dashed border-must-border rounded-xl p-8 text-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
              onClick={handleUploadClick}
            >
              <UploadCloud className="w-10 h-10 text-must-text-secondary mx-auto mb-3" />
              <p className="text-sm font-medium text-must-text-primary mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-must-text-secondary">
                CSV, Excel, or PDF (max. 10MB)
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.xls,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="space-y-3 pt-4">
              <div>
                <label className="block text-sm font-medium text-must-text-primary mb-1">
                  {translations.assignToFaculty}
                </label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-must-border bg-must-surface text-sm focus:ring-2 focus:ring-must-green outline-none"
                  value={selectedFaculty}
                  onChange={(e) => setSelectedFaculty(e.target.value)}
                >
                  <option value="">Select Faculty...</option>
                  <option>Engineering</option>
                  <option>Medicine</option>
                  <option>Computer Science</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-must-text-primary mb-1">
                  {translations.assignToLevel}
                </label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-must-border bg-must-surface text-sm focus:ring-2 focus:ring-must-green outline-none"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                >
                  <option value="">Select Level...</option>
                  <option>Level 1</option>
                  <option>Level 2</option>
                  <option>Level 3</option>
                  <option>Level 4</option>
                </select>
              </div>
              <Button
                className="w-full mt-2"
                onClick={handlePublish}
                icon={<Calendar className="w-4 h-4" />}
              >
                {translations.publishSchedule}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <h2 className="text-lg font-semibold text-must-text-primary">
              {monthYear}
            </h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handlePrevMonth} icon={<ChevronLeft className="w-4 h-4" />} />
              <Button variant="outline" size="sm" onClick={handleNextMonth} icon={<ChevronRight className="w-4 h-4" />} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-px bg-must-border rounded-lg overflow-hidden border border-must-border">
              {days.map((day) => (
                <div
                  key={day}
                  className="bg-must-surface py-2 text-center text-xs font-semibold text-must-text-secondary"
                >
                  {day}
                </div>
              ))}

              {calendarDays.map((date, i) => {
                const isCurrentMonth = date !== null;
                const isToday = date === new Date().getDate() && 
                  currentMonth.getMonth() === new Date().getMonth() &&
                  currentMonth.getFullYear() === new Date().getFullYear();
                const dayEvents = date ? events[date] || [] : [];

                return (
                  <div
                    key={i}
                    className={`min-h-[100px] bg-must-surface p-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${!isCurrentMonth ? 'opacity-40' : ''}`}
                  >
                    {date && (
                      <>
                        <span
                          className={`text-sm font-medium inline-flex items-center justify-center w-6 h-6 rounded-full ${
                            isToday 
                              ? 'bg-must-green text-white' 
                              : 'text-must-text-primary'
                          }`}
                        >
                          {date}
                        </span>
                        {dayEvents.map((event, idx) => (
                          <div 
                            key={idx}
                            className="mt-1 px-2 py-1 text-[10px] font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-white rounded truncate"
                          >
                            {event}
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
