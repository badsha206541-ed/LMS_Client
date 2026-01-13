import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Card } from '../ui/card';
import {
  Search,
  Filter,
  BookOpen,
  Video,
  FileText,
  Award,
  TrendingUp,
  Clock,
  CheckCircle2,
  Circle,
  Play,
  Download,
  Star,
  BarChart3,
  Target,
  Trophy,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react';
// import { ImageWithFallback } from '../figma/ImageWithFallback';





const MODULES = [
  {
    id: 'aem-fundamentals',
    title: 'AEM Fundamentals',
    description: 'Master the basics of Adobe Experience Manager. Learn about architecture, components, templates, and core concepts.',
    difficulty: 'Beginner',
    duration: '6 hours',
    thumbnail: 'https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjgxOTI3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    objectives: [
      'Understand AEM architecture and core concepts',
      'Navigate the AEM authoring environment',
      'Create and manage pages',
      'Work with components and templates',
    ],
    videos: [
      { id: 'v1', title: 'Introduction to AEM', duration: '45 min', driveLink: 'https://drive.google.com/file/d/example1' },
      { id: 'v2', title: 'AEM Architecture Overview', duration: '60 min', driveLink: 'https://drive.google.com/file/d/example2' },
      { id: 'v3', title: 'Authoring in AEM', duration: '50 min', driveLink: 'https://drive.google.com/file/d/example3' },
      { id: 'v4', title: 'Components & Templates Basics', duration: '55 min', driveLink: 'https://drive.google.com/file/d/example4' },
    ],
    documents: [
      { id: 'd1', title: 'AEM Fundamentals Guide', type: 'PDF', driveLink: 'https://drive.google.com/file/d/doc1' },
      { id: 'd2', title: 'Quick Reference Card', type: 'PDF', driveLink: 'https://drive.google.com/file/d/doc2' },
      { id: 'd3', title: 'Best Practices Checklist', type: 'DOCX', driveLink: 'https://drive.google.com/file/d/doc3' },
    ],
  },
  {
    id: 'aem-components',
    title: 'AEM Components Development',
    description: 'Deep dive into creating custom AEM components. Learn HTL, Sling Models, and component best practices.',
    difficulty: 'Intermediate',
    duration: '8 hours',
    thumbnail: 'https://images.unsplash.com/photo-1761319115499-872737b89e44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkeSUyMGJvb2tzJTIwa25vd2xlZGdlfGVufDF8fHx8MTc2ODI3NTIwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    objectives: [
      'Build custom AEM components',
      'Master HTL (HTML Template Language)',
      'Implement Sling Models',
      'Apply component design patterns',
    ],
    videos: [
      { id: 'v5', title: 'Component Development Basics', duration: '70 min', driveLink: 'https://drive.google.com/file/d/example5' },
      { id: 'v6', title: 'HTL Deep Dive', duration: '65 min', driveLink: 'https://drive.google.com/file/d/example6' },
      { id: 'v7', title: 'Sling Models Explained', duration: '75 min', driveLink: 'https://drive.google.com/file/d/example7' },
      { id: 'v8', title: 'Component Best Practices', duration: '50 min', driveLink: 'https://drive.google.com/file/d/example8' },
    ],
    documents: [
      { id: 'd4', title: 'HTL Syntax Guide', type: 'PDF', driveLink: 'https://drive.google.com/file/d/doc4' },
      { id: 'd5', title: 'Sling Models Cheat Sheet', type: 'PDF', driveLink: 'https://drive.google.com/file/d/doc5' },
      { id: 'd6', title: 'Component Examples Library', type: 'ZIP', driveLink: 'https://drive.google.com/file/d/doc6' },
    ],
  },
  {
    id: 'aem-templates',
    title: 'AEM Templates & Policies',
    description: 'Learn to create editable templates, configure policies, and structure your AEM sites effectively.',
    difficulty: 'Intermediate',
    duration: '5 hours',
    thumbnail: 'https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjgxOTI3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    objectives: [
      'Create editable templates',
      'Configure template policies',
      'Manage template structure',
      'Implement page components',
    ],
    videos: [
      { id: 'v9', title: 'Template Types Overview', duration: '40 min', driveLink: 'https://drive.google.com/file/d/example9' },
      { id: 'v10', title: 'Creating Editable Templates', duration: '55 min', driveLink: 'https://drive.google.com/file/d/example10' },
      { id: 'v11', title: 'Template Policies & Structure', duration: '50 min', driveLink: 'https://drive.google.com/file/d/example11' },
      { id: 'v12', title: 'Advanced Template Techniques', duration: '45 min', driveLink: 'https://drive.google.com/file/d/example12' },
    ],
    documents: [
      { id: 'd7', title: 'Template Architecture Guide', type: 'PDF', driveLink: 'https://drive.google.com/file/d/doc7' },
      { id: 'd8', title: 'Policy Configuration Handbook', type: 'DOCX', driveLink: 'https://drive.google.com/file/d/doc8' },
    ],
  },
  {
    id: 'aem-workflows',
    title: 'AEM Workflows & DAM',
    description: 'Master workflow creation and Digital Asset Management in AEM. Learn to automate processes and manage assets efficiently.',
    difficulty: 'Advanced',
    duration: '7 hours',
    thumbnail: 'https://images.unsplash.com/photo-1766722568942-03cc930a1f7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2hpZXZlbWVudCUyMHN1Y2Nlc3MlMjBjZXJ0aWZpY2F0ZXxlbnwxfHx8fDE3NjgyNzUyMDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    objectives: [
      'Design custom workflows',
      'Manage digital assets in DAM',
      'Implement asset processing',
      'Configure metadata schemas',
    ],
    videos: [
      { id: 'v13', title: 'Workflow Fundamentals', duration: '60 min', driveLink: 'https://drive.google.com/file/d/example13' },
      { id: 'v14', title: 'Building Custom Workflows', duration: '75 min', driveLink: 'https://drive.google.com/file/d/example14' },
      { id: 'v15', title: 'DAM Overview & Best Practices', duration: '55 min', driveLink: 'https://drive.google.com/file/d/example15' },
      { id: 'v16', title: 'Asset Processing & Metadata', duration: '50 min', driveLink: 'https://drive.google.com/file/d/example16' },
    ],
    documents: [
      { id: 'd9', title: 'Workflow Design Patterns', type: 'PDF', driveLink: 'https://drive.google.com/file/d/doc9' },
      { id: 'd10', title: 'DAM Configuration Guide', type: 'PDF', driveLink: 'https://drive.google.com/file/d/doc10' },
      { id: 'd11', title: 'Metadata Schema Examples', type: 'ZIP', driveLink: 'https://drive.google.com/file/d/doc11' },
    ],
  },
  {
    id: 'aem-dispatcher',
    title: 'AEM Dispatcher & Performance',
    description: 'Optimize AEM performance with Dispatcher configuration, caching strategies, and performance tuning techniques.',
    difficulty: 'Advanced',
    duration: '6 hours',
    thumbnail: 'https://images.unsplash.com/photo-1761319115499-872737b89e44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkeSUyMGJvb2tzJTIwa25vd2xlZGdlfGVufDF8fHx8MTc2ODI3NTIwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    objectives: [
      'Configure AEM Dispatcher',
      'Implement caching strategies',
      'Optimize performance',
      'Troubleshoot common issues',
    ],
    videos: [
      { id: 'v17', title: 'Dispatcher Basics', duration: '50 min', driveLink: 'https://drive.google.com/file/d/example17' },
      { id: 'v18', title: 'Caching Strategies', duration: '65 min', driveLink: 'https://drive.google.com/file/d/example18' },
      { id: 'v19', title: 'Performance Optimization', duration: '70 min', driveLink: 'https://drive.google.com/file/d/example19' },
      { id: 'v20', title: 'Troubleshooting Guide', duration: '45 min', driveLink: 'https://drive.google.com/file/d/example20' },
    ],
    documents: [
      { id: 'd12', title: 'Dispatcher Configuration Manual', type: 'PDF', driveLink: 'https://drive.google.com/file/d/doc12' },
      { id: 'd13', title: 'Performance Tuning Checklist', type: 'DOCX', driveLink: 'https://drive.google.com/file/d/doc13' },
    ],
  },
  {
    id: 'aem-content-fragments',
    title: 'AEM Content Fragments & GraphQL',
    description: 'Learn to create and manage content fragments, models, and use GraphQL for headless content delivery.',
    difficulty: 'Intermediate',
    duration: '5 hours',
    thumbnail: 'https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjgxOTI3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    objectives: [
      'Create content fragment models',
      'Manage content fragments',
      'Query with GraphQL',
      'Implement headless architecture',
    ],
    videos: [
      { id: 'v21', title: 'Content Fragments Introduction', duration: '45 min', driveLink: 'https://drive.google.com/file/d/example21' },
      { id: 'v22', title: 'Building Content Models', duration: '55 min', driveLink: 'https://drive.google.com/file/d/example22' },
      { id: 'v23', title: 'GraphQL in AEM', duration: '60 min', driveLink: 'https://drive.google.com/file/d/example23' },
      { id: 'v24', title: 'Headless Content Delivery', duration: '50 min', driveLink: 'https://drive.google.com/file/d/example24' },
    ],
    documents: [
      { id: 'd14', title: 'Content Fragments Guide', type: 'PDF', driveLink: 'https://drive.google.com/file/d/doc14' },
      { id: 'd15', title: 'GraphQL Query Examples', type: 'PDF', driveLink: 'https://drive.google.com/file/d/doc15' },
    ],
  },
];



export function LearningPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedModule, setSelectedModule] = useState(null);
  const [progress, setProgress] = useState({});
  const [showStats, setShowStats] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('aem-learning-progress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
  }, []);

  // Save progress to localStorage
  const saveProgress = (newProgress) => {
    setProgress(newProgress);
    localStorage.setItem('aem-learning-progress', JSON.stringify(newProgress));
  };

  const toggleVideoComplete = (moduleId, videoId) => {
    const moduleProgress = progress[moduleId] || { completedVideos: [], completedDocuments: [], bookmarked: false };
    const completedVideos = moduleProgress.completedVideos.includes(videoId)
      ? moduleProgress.completedVideos.filter((id) => id !== videoId)
      : [...moduleProgress.completedVideos, videoId];

    saveProgress({
      ...progress,
      [moduleId]: {
        ...moduleProgress,
        completedVideos,
        lastAccessed: new Date().toISOString(),
      },
    });
  };

  const toggleDocumentComplete = (moduleId, documentId) => {
    const moduleProgress = progress[moduleId] || { completedVideos: [], completedDocuments: [], bookmarked: false };
    const completedDocuments = moduleProgress.completedDocuments.includes(documentId)
      ? moduleProgress.completedDocuments.filter((id) => id !== documentId)
      : [...moduleProgress.completedDocuments, documentId];

    saveProgress({
      ...progress,
      [moduleId]: {
        ...moduleProgress,
        completedDocuments,
        lastAccessed: new Date().toISOString(),
      },
    });
  };

  const toggleBookmark = (moduleId) => {
    const moduleProgress = progress[moduleId] || { completedVideos: [], completedDocuments: [], bookmarked: false };
    saveProgress({
      ...progress,
      [moduleId]: {
        ...moduleProgress,
        bookmarked: !moduleProgress.bookmarked,
      },
    });
  };

  const getModuleProgress = (module) => {
    const moduleProgress = progress[module.id] || { completedVideos: [], completedDocuments: [], bookmarked: false };
    const totalItems = module.videos.length + module.documents.length;
    const completedItems = moduleProgress.completedVideos.length + moduleProgress.completedDocuments.length;
    return totalItems > 0 ? (completedItems / totalItems) * 100 : 0;
  };

  const getOverallProgress = () => {
    const totalModules = MODULES.length;
    const completedModules = MODULES.filter((module) => getModuleProgress(module) === 100).length;
    return totalModules > 0 ? (completedModules / totalModules) * 100 : 0;
  };

  const getTotalCompletedVideos = () => {
    return Object.values(progress).reduce((sum, p) => sum + p.completedVideos.length, 0);
  };

  const getTotalCompletedDocuments = () => {
    return Object.values(progress).reduce((sum, p) => sum + p.completedDocuments.length, 0);
  };

  const filteredModules = MODULES.filter((module) => {
    const matchesSearch = module.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      module.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = selectedDifficulty === 'all' || module.difficulty === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'Advanced':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  if (showStats) {
    return (
      <div className="p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900 dark:text-white">Learning Statistics</h2>
            <Button variant="outline" onClick={() => setShowStats(false)}>
              Back to Modules
            </Button>
          </div>

          {/* Overall Progress Card */}
          <Card className="p-6 mb-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white">Overall Progress</h3>
                  <p className="text-gray-600 dark:text-gray-400">AEM Learning Journey</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-gray-900 dark:text-white">{Math.round(getOverallProgress())}%</div>
                <p className="text-gray-500 dark:text-gray-400">Completed</p>
              </div>
            </div>
            <Progress value={getOverallProgress()} className="h-3" />
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Modules Completed</p>
                  <p className="text-gray-900 dark:text-white">
                    {MODULES.filter((m) => getModuleProgress(m) === 100).length} / {MODULES.length}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Video className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Videos Watched</p>
                  <p className="text-gray-900 dark:text-white">{getTotalCompletedVideos()}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Documents Read</p>
                  <p className="text-gray-900 dark:text-white">{getTotalCompletedDocuments()}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                  <BookmarkCheck className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Bookmarked</p>
                  <p className="text-gray-900 dark:text-white">
                    {Object.values(progress).filter((p) => p.bookmarked).length}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Module Progress List */}
          <Card className="p-6">
            <h3 className="text-gray-900 dark:text-white mb-4">Module Progress Details</h3>
            <div className="space-y-4">
              {MODULES.map((module) => {
                const moduleProgress = getModuleProgress(module);
                const isCompleted = moduleProgress === 100;
                return (
                  <div key={module.id} className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-900 dark:text-white font-medium">{module.title}</span>
                          {isCompleted && <Award className="w-4 h-4 text-yellow-500" />}
                        </div>
                        <span className="text-gray-600 dark:text-gray-400">{Math.round(moduleProgress)}%</span>
                      </div>
                      <Progress value={moduleProgress} className="h-2" />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (selectedModule) {
    const moduleProgress = progress[selectedModule.id] || { completedVideos: [], completedDocuments: [], bookmarked: false };
    const currentProgress = getModuleProgress(selectedModule);
    const isCompleted = currentProgress === 100;

    return (
      <div className="p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <Button variant="outline" onClick={() => setSelectedModule(null)} className="mb-6">
            ← Back to Modules
          </Button>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Module Header */}
              <Card className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-48 h-48 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={selectedModule.thumbnail}
                      alt={selectedModule.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h1 className="text-gray-900 dark:text-white mb-2">{selectedModule.title}</h1>
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <Badge className={getDifficultyColor(selectedModule.difficulty)}>
                            {selectedModule.difficulty}
                          </Badge>
                          <Badge variant="outline" className="gap-1">
                            <Clock className="w-3 h-3" />
                            {selectedModule.duration}
                          </Badge>
                          {isCompleted && (
                            <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                              <Award className="w-3 h-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleBookmark(selectedModule.id)}
                      >
                        {moduleProgress.bookmarked ? (
                          <BookmarkCheck className="w-5 h-5 text-blue-600" />
                        ) : (
                          <Bookmark className="w-5 h-5" />
                        )}
                      </Button>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{selectedModule.description}</p>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-700 dark:text-gray-300">Progress</span>
                        <span className="text-gray-900 dark:text-white font-semibold">{Math.round(currentProgress)}%</span>
                      </div>
                      <Progress value={currentProgress} className="h-2" />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Videos Section */}
              <Card className="p-6">
                <h3 className="text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Video className="w-5 h-5" />
                  Video Lectures ({selectedModule.videos.length})
                </h3>
                <div className="space-y-3">
                  {selectedModule.videos.map((video) => {
                    const isComplete = moduleProgress.completedVideos.includes(video.id);
                    return (
                      <div
                        key={video.id}
                        className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <button
                          onClick={() => toggleVideoComplete(selectedModule.id, video.id)}
                          className="flex-shrink-0"
                        >
                          {isComplete ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                          ) : (
                            <Circle className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                        <div className="flex-1 min-w-0">
                          <p className={`font-medium truncate ${isComplete ? 'text-gray-500 dark:text-gray-400 line-through' : 'text-gray-900 dark:text-white'}`}>
                            {video.title}
                          </p>
                          <p className="text-gray-500 dark:text-gray-400 text-sm">{video.duration}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.open(video.driveLink, '_blank')}
                          className="flex-shrink-0"
                        >
                          <Play className="w-4 h-4 mr-1" />
                          Watch
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* Documents Section */}
              <Card className="p-6">
                <h3 className="text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Documents & Resources ({selectedModule.documents.length})
                </h3>
                <div className="space-y-3">
                  {selectedModule.documents.map((document) => {
                    const isComplete = moduleProgress.completedDocuments.includes(document.id);
                    return (
                      <div
                        key={document.id}
                        className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <button
                          onClick={() => toggleDocumentComplete(selectedModule.id, document.id)}
                          className="flex-shrink-0"
                        >
                          {isComplete ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                          ) : (
                            <Circle className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                        <div className="flex-1 min-w-0">
                          <p className={`font-medium truncate ${isComplete ? 'text-gray-500 dark:text-gray-400 line-through' : 'text-gray-900 dark:text-white'}`}>
                            {document.title}
                          </p>
                          <p className="text-gray-500 dark:text-gray-400 text-sm">{document.type}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.open(document.driveLink, '_blank')}
                          className="flex-shrink-0"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Open
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Learning Objectives */}
              <Card className="p-6">
                <h3 className="text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Learning Objectives
                </h3>
                <ul className="space-y-3">
                  {selectedModule.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400 text-sm">{objective}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Quick Stats */}
              <Card className="p-6">
                <h3 className="text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Module Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Videos</span>
                    <span className="text-gray-900 dark:text-white font-medium">
                      {moduleProgress.completedVideos.length} / {selectedModule.videos.length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Documents</span>
                    <span className="text-gray-900 dark:text-white font-medium">
                      {moduleProgress.completedDocuments.length} / {selectedModule.documents.length}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Completion</span>
                    <span className="text-gray-900 dark:text-white font-medium">{Math.round(currentProgress)}%</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-gray-900 dark:text-white mb-2">AEM Learning Center</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Master Adobe Experience Manager with comprehensive video tutorials and documentation
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="p-6 mb-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-gray-900 dark:text-white mb-1">Your Learning Journey</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {MODULES.filter((m) => getModuleProgress(m) === 100).length} of {MODULES.length} modules completed
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowStats(true)}>
                <BarChart3 className="w-4 h-4 mr-2" />
                View Stats
              </Button>
            </div>
          </div>
          <Progress value={getOverallProgress()} className="h-3" />
          <div className="flex items-center justify-between mt-2">
            <span className="text-gray-600 dark:text-gray-400 text-sm">Overall Progress</span>
            <span className="text-gray-900 dark:text-white font-semibold">{Math.round(getOverallProgress())}%</span>
          </div>
        </Card>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search modules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={selectedDifficulty === 'all' ? 'default' : 'outline'}
              onClick={() => setSelectedDifficulty('all')}
            >
              All
            </Button>
            <Button
              variant={selectedDifficulty === 'Beginner' ? 'default' : 'outline'}
              onClick={() => setSelectedDifficulty('Beginner')}
            >
              Beginner
            </Button>
            <Button
              variant={selectedDifficulty === 'Intermediate' ? 'default' : 'outline'}
              onClick={() => setSelectedDifficulty('Intermediate')}
            >
              Intermediate
            </Button>
            <Button
              variant={selectedDifficulty === 'Advanced' ? 'default' : 'outline'}
              onClick={() => setSelectedDifficulty('Advanced')}
            >
              Advanced
            </Button>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((module) => {
            const moduleProgress = getModuleProgress(module);
            const isBookmarked = progress[module.id]?.bookmarked;
            const isCompleted = moduleProgress === 100;

            return (
              <Card
                key={module.id}
                className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                onClick={() => setSelectedModule(module)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={module.thumbnail}
                    alt={module.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  {isBookmarked && (
                    <div className="absolute top-3 right-3">
                      <BookmarkCheck className="w-5 h-5 text-white" />
                    </div>
                  )}
                  {isCompleted && (
                    <div className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      Completed
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-semibold mb-1">{module.title}</h3>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className={getDifficultyColor(module.difficulty)}>{module.difficulty}</Badge>
                    <Badge variant="outline" className="gap-1">
                      <Clock className="w-3 h-3" />
                      {module.duration}
                    </Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {module.description}
                  </p>
                  <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Video className="w-4 h-4" />
                      {module.videos.length} videos
                    </span>
                    <span className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      {module.documents.length} docs
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-600 dark:text-gray-400 text-sm">Progress</span>
                      <span className="text-gray-900 dark:text-white font-medium text-sm">
                        {Math.round(moduleProgress)}%
                      </span>
                    </div>
                    <Progress value={moduleProgress} className="h-2" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredModules.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-gray-900 dark:text-white mb-2">No modules found</h3>
            <p className="text-gray-600 dark:text-gray-400">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
