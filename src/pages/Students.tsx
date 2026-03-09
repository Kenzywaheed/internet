import { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Eye,
  MessageSquare,
  Download,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { useLanguage } from '../context/LanguageContext';

interface Student {
  id: string;
  name: string;
  nationality: string;
  faculty: string;
  level: string;
  advisor: string;
  status: string;
}

const initialStudents: Student[] = [
  { id: '2023001', name: 'Ahmed Al-Fayed', nationality: '🇪🇬 Egypt', faculty: 'Engineering', level: 'Level 3', advisor: 'Dr. Sarah', status: 'Active' },
  { id: '2023045', name: 'Fatima Bello', nationality: '🇳🇬 Nigeria', faculty: 'Medicine', level: 'Level 2', advisor: 'Dr. Omar', status: 'Active' },
  { id: '2022102', name: 'Raj Patel', nationality: '🇮🇳 India', faculty: 'CS', level: 'Level 4', advisor: 'Dr. Hisham', status: 'Active' },
  { id: '2024012', name: 'Ali Khan', nationality: '🇵🇰 Pakistan', faculty: 'Business', level: 'Level 1', advisor: 'Dr. Mona', status: 'Inactive' },
  { id: '2021088', name: 'Maria Garcia', nationality: '🇪🇸 Spain', faculty: 'Arts', level: 'Level 4', advisor: 'Dr. Tarek', status: 'Graduated' },
  { id: '2023156', name: 'John Doe', nationality: '🇺🇸 USA', faculty: 'Engineering', level: 'Level 2', advisor: 'Dr. Sarah', status: 'Active' },
  { id: '2022099', name: 'Aisha Mohammed', nationality: '🇸🇦 Saudi Arabia', faculty: 'Pharmacy', level: 'Level 3', advisor: 'Dr. Youssef', status: 'Suspended' },
  { id: '2024033', name: 'Chen Wei', nationality: '🇨🇳 China', faculty: 'CS', level: 'Level 1', advisor: 'Dr. Hisham', status: 'Active' },
  { id: '2023077', name: 'Hassan Ali', nationality: '🇮🇶 Iraq', faculty: 'Medicine', level: 'Level 2', advisor: 'Dr. Omar', status: 'Active' },
  { id: '2021005', name: 'Sara Smith', nationality: '🇬🇧 UK', faculty: 'Business', level: 'Level 4', advisor: 'Dr. Mona', status: 'Active' },
];

export function Students(): React.ReactElement {
  const { translations } = useLanguage();
  const [students] = useState<Student[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCountry = !selectedCountry || student.nationality.toLowerCase().includes(selectedCountry.toLowerCase());
    const matchesFaculty = !selectedFaculty || student.faculty.toLowerCase().includes(selectedFaculty.toLowerCase());
    return matchesSearch && matchesCountry && matchesFaculty;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredStudents.length);
  const paginatedStudents = filteredStudents.slice(startIndex, endIndex);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleAddStudent = () => {
    alert('Add Student functionality - would open a modal');
  };

  const handleViewProfile = (student: Student) => {
    console.log('View profile:', student);
    alert(`Viewing profile for ${student.name}`);
  };

  const handleSendMessage = (student: Student) => {
    console.log('Send message:', student);
    alert(`Send message to ${student.name}`);
  };

  const handleDownloadDocs = (student: Student) => {
    console.log('Download docs:', student);
    alert(`Download documents for ${student.name}`);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge variant="success">{status}</Badge>;
      case 'Inactive':
        return <Badge variant="default">{status}</Badge>;
      case 'Suspended':
        return <Badge variant="danger">{status}</Badge>;
      case 'Graduated':
        return <Badge variant="info">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-must-text-primary">
          {translations.studentsManagement}
        </h1>
        <Button icon={<Plus className="w-4 h-4" />} onClick={handleAddStudent}>
          {translations.addStudent}
        </Button>
      </div>

      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder={translations.searchByIdName}
              icon={<Search className="w-4 h-4" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0">
            <select 
              className="px-4 py-2 rounded-lg border border-must-border bg-must-surface text-sm focus:ring-2 focus:ring-must-green outline-none min-w-[140px]"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
            >
              <option value="">{translations.allCountries}</option>
              <option value="egypt">Egypt</option>
              <option value="nigeria">Nigeria</option>
              <option value="india">India</option>
            </select>
            <select 
              className="px-4 py-2 rounded-lg border border-must-border bg-must-surface text-sm focus:ring-2 focus:ring-must-green outline-none min-w-[140px]"
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value)}
            >
              <option value="">{translations.allFaculties}</option>
              <option value="engineering">Engineering</option>
              <option value="medicine">Medicine</option>
              <option value="cs">Computer Science</option>
            </select>
            <Button variant="outline" icon={<Filter className="w-4 h-4" />}>
              {translations.moreFilters}
            </Button>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-must-border">
                <th className="px-6 py-4 text-sm font-semibold text-must-text-secondary">{translations.studentId}</th>
                <th className="px-6 py-4 text-sm font-semibold text-must-text-secondary">{translations.fullName}</th>
                <th className="px-6 py-4 text-sm font-semibold text-must-text-secondary">{translations.nationality}</th>
                <th className="px-6 py-4 text-sm font-semibold text-must-text-secondary">{translations.faculty}</th>
                <th className="px-6 py-4 text-sm font-semibold text-must-text-secondary">{translations.level}</th>
                <th className="px-6 py-4 text-sm font-semibold text-must-text-secondary">{translations.status}</th>
                <th className="px-6 py-4 text-sm font-semibold text-must-text-secondary text-right">{translations.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-must-border">
              {paginatedStudents.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium text-must-text-primary">{student.id}</td>
                  <td className="px-6 py-4 text-sm text-must-text-primary flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-must-navy text-white flex items-center justify-center text-xs font-bold">
                      {student.name.charAt(0)}
                    </div>
                    {student.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-must-text-secondary">{student.nationality}</td>
                  <td className="px-6 py-4 text-sm text-must-text-secondary">{student.faculty}</td>
                  <td className="px-6 py-4 text-sm text-must-text-secondary">{student.level}</td>
                  <td className="px-6 py-4 text-sm">{getStatusBadge(student.status)}</td>
                  <td className="px-6 py-4 text-sm text-right space-x-2">
                    <button
                      onClick={() => handleViewProfile(student)}
                      className="p-1.5 text-slate-400 hover:text-must-navy transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-slate-700"
                      title={translations.viewProfile}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleSendMessage(student)}
                      className="p-1.5 text-slate-400 hover:text-must-green transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-slate-700"
                      title={translations.sendMessage}
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDownloadDocs(student)}
                      className="p-1.5 text-slate-400 hover:text-must-gold transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-slate-700"
                      title={translations.downloadDocuments}
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-must-border flex items-center justify-between">
          <span className="text-sm text-must-text-secondary">
            Showing {startIndex + 1} to {endIndex} of {filteredStudents.length} entries
          </span>
          <div className="flex gap-1">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button 
                key={page}
                variant={currentPage === page ? "primary" : "outline"} 
                size="sm"
                onClick={() => handlePageChange(page)}
              >
                {page}
              </Button>
            ))}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleNextPage}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
