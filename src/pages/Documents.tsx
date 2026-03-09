import { useState, useRef } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useLanguage } from '../context/LanguageContext';
import { Upload, FileText, Download, Eye, Trash2 } from 'lucide-react';

interface Document {
  id: number;
  name: string;
  size: string;
  date: string;
  category: string;
}

const initialDocuments: Document[] = [
  { id: 1, name: 'Academic_Calendar_2024_2025.pdf', size: '2.4 MB', date: 'Sep 01, 2024', category: 'Academic Calendar' },
  { id: 2, name: 'University_Regulations_v2.pdf', size: '5.1 MB', date: 'Aug 15, 2024', category: 'University Regulations' },
  { id: 3, name: 'Visa_Requirements_Guide.pdf', size: '1.8 MB', date: 'Sep 10, 2024', category: 'Visa Requirements' },
  { id: 4, name: 'Engineering_Faculty_Rules.pdf', size: '3.2 MB', date: 'Aug 20, 2024', category: 'Faculty Regulations' },
  { id: 5, name: 'Medicine_Faculty_Rules.pdf', size: '3.5 MB', date: 'Aug 21, 2024', category: 'Faculty Regulations' },
  { id: 6, name: 'Student_Code_of_Conduct.pdf', size: '1.2 MB', date: 'Jul 30, 2024', category: 'University Regulations' },
];

export function Documents(): React.ReactElement {
  const { translations } = useLanguage();
  const [activeTab, setActiveTab] = useState('All');
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = ['All', 'Academic Calendar', 'University Regulations', 'Visa Requirements', 'Faculty Regulations'];

  const filteredDocuments = documents.filter((doc) => {
    return activeTab === 'All' || doc.category === activeTab;
  });

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newDoc: Document = {
        id: Date.now(),
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        category: 'Other',
      };
      setDocuments((prev) => [newDoc, ...prev]);
      console.log('Uploaded:', file.name);
    }
  };

  const handlePreview = (doc: Document) => {
    console.log('Preview:', doc);
    alert(`Previewing ${doc.name}`);
  };

  const handleDownload = (doc: Document) => {
    console.log('Download:', doc);
    alert(`Downloading ${doc.name}`);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this document?')) {
      setDocuments((prev) => prev.filter((d) => d.id !== id));
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-must-text-primary">
          {translations.documentsManagement}
        </h1>
        <Button icon={<Upload className="w-4 h-4" />} onClick={handleUploadClick}>
          {translations.uploadDocument}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.xls,.xlsx,.csv"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <div className="flex border-b border-must-border overflow-x-auto">
        {categories.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-must-green text-must-green'
                : 'border-transparent text-must-text-secondary hover:text-must-text-primary hover:border-slate-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredDocuments.map((doc) => (
          <Card
            key={doc.id}
            className="group hover:border-must-navy/30 transition-all duration-300"
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-must-navy dark:text-white rounded-xl shrink-0 group-hover:scale-110 transition-transform">
                  <FileText className="w-8 h-8" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3
                    className="font-semibold text-must-text-primary text-sm truncate mb-1"
                    title={doc.name}
                  >
                    {doc.name}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-must-text-secondary mb-3">
                    <span>{doc.size}</span>
                    <span>•</span>
                    <span>{doc.date}</span>
                  </div>
                  <span className="inline-block px-2 py-1 bg-slate-100 dark:bg-slate-800 text-must-text-secondary text-[10px] font-medium rounded">
                    {doc.category}
                  </span>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-must-border flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handlePreview(doc)}
                  icon={<Eye className="w-4 h-4" />}
                  className="h-8"
                >
                  {translations.preview}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDownload(doc)}
                  icon={<Download className="w-4 h-4" />}
                  className="h-8"
                >
                  {translations.download}
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(doc.id)}
                  icon={<Trash2 className="w-4 h-4" />}
                  className="h-8 bg-red-50 text-red-600 hover:bg-red-100 border-none dark:bg-red-900/20 dark:hover:bg-red-900/40"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
