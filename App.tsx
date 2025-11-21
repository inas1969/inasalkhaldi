import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';
import { Dropzone } from './components/Dropzone';
import { MediaList } from './components/MediaList';
import { MediaPreview } from './components/MediaPreview';
import { AIResults } from './components/AIResults';
import { ScientificReport } from './components/ScientificReport';
import { LoginModal } from './components/LoginModal';
import { UserMenu } from './components/UserMenu';
import { MediaFile, MediaType, UploadStatus } from './types';
import { analyzeMedia } from './services/geminiService';
import { performScientificAnalysis } from './services/scientificAnalysisService';
import { checkAuth, getCurrentUser, User as AuthUser } from './services/authService';
import { 
  Sparkles, 
  User, 
  Brain, 
  Globe, 
  ShieldCheck, 
  CheckCircle,
  Activity,
  Zap
} from 'lucide-react';

const App = () => {
  const { t, i18n } = useTranslation();
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisMode, setAnalysisMode] = useState<'basic' | 'scientific'>('basic');
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language);
  const [showToast, setShowToast] = useState(false);
  
  // Auth State
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const activeFile = files.find(f => f.id === activeFileId) || null;
  const aiResults = activeFile?.analysis || null;

  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: t('smartAnalysis'),
      description: t('smartAnalysisDesc')
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: t('instantResults'),
      description: t('instantResultsDesc')
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: t('fullSecurity'),
      description: t('fullSecurityDesc')
    }
  ];

  const toggleLanguage = () => {
    const newLang = currentLanguage === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    setCurrentLanguage(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  useEffect(() => {
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  // Check authentication on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const isAuthenticated = await checkAuth();
        if (isAuthenticated) {
          const user = getCurrentUser();
          setCurrentUser(user);
        }
      } catch (error) {
        console.error("Auth check failed", error);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    initializeAuth();
  }, []);

  const handleFileUpload = useCallback((newFiles: File[]) => {
    const processedFiles: MediaFile[] = newFiles.map(file => ({
      id: uuidv4(),
      file,
      url: URL.createObjectURL(file),
      type: file.type.startsWith('video') ? MediaType.VIDEO : MediaType.GIF,
      status: UploadStatus.UPLOADING, 
      progress: 0
    }));

    setFiles(prev => [...prev, ...processedFiles]);
    if (!activeFileId && processedFiles.length > 0) {
      setActiveFileId(processedFiles[0].id);
    }

    // Simulate upload progress
    processedFiles.forEach(file => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 15 + 5;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setFiles(prev => prev.map(f => 
            f.id === file.id ? { ...f, status: UploadStatus.COMPLETED, progress: 100 } : f
          ));
          setShowToast(true);
          setTimeout(() => setShowToast(false), 3000);
        } else {
          setFiles(prev => prev.map(f => 
            f.id === file.id ? { ...f, progress } : f
          ));
        }
      }, 200);
    });
  }, [activeFileId]);

  const handleDelete = (id: string) => {
    setFiles(prev => {
      const newFiles = prev.filter(f => f.id !== id);
      const fileToDelete = prev.find(f => f.id === id);
      if (fileToDelete) URL.revokeObjectURL(fileToDelete.url);
      
      if (activeFileId === id) {
        setActiveFileId(newFiles.length > 0 ? newFiles[0].id : null);
      }
      return newFiles;
    });
  };

  const handleAnalyze = async () => {
    if (!activeFile || isAnalyzing) return;
    
    if (!currentUser) {
      setShowLoginModal(true);
      return;
    }

    setIsAnalyzing(true);
    try {
      let result;
      if (analysisMode === 'basic') {
         result = await analyzeMedia(activeFile.file, i18n.language);
      } else {
         result = await performScientificAnalysis(activeFile.file, i18n.language);
      }

      if (result) {
        setFiles(prev => prev.map(f => 
          f.id === activeFile.id ? { ...f, analysis: result } : f
        ));
      }
    } catch (error) {
      console.error('Analysis failed:', error);
      alert(t('analysisFailed'));
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  const handleLogin = (user: AuthUser) => {
    setCurrentUser(user);
    setShowLoginModal(false);
  };
  
  const handleLogout = () => {
    setCurrentUser(null);
    setFiles([]);
    setActiveFileId(null);
  };

  const isRTL = currentLanguage === 'ar';

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">{t('loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 transition-colors duration-300 font-sans ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 right-5 left-5 md:left-auto md:right-10 z-50 bg-white/90 backdrop-blur-md border-l-4 border-green-500 shadow-2xl rounded-lg p-4 flex items-center gap-3 animate-fade-in">
          <CheckCircle className="w-6 h-6 text-green-500" />
          <div>
            <h4 className="font-bold text-gray-800">{t('statusCompleted')}</h4>
            <p className="text-sm text-gray-600">{t('uploadSuccess')}</p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg transform transition-transform hover:scale-105">
                <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {t('appTitle')}
                </h1>
                <p className="text-xs text-gray-500 font-medium tracking-wide">{t('appSubtitle')}</p>
              </div>
            </div>
            
            <nav className="flex items-center gap-3 sm:gap-4">
              <button 
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-3 py-2 sm:px-4 rounded-xl bg-gray-100/80 text-gray-700 font-semibold hover:bg-white hover:shadow-md transition-all duration-300 group"
              >
                <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-blue-600 transition-colors" />
                <span className="hidden sm:inline text-sm">{currentLanguage === 'en' ? 'العربية' : 'English'}</span>
              </button>
              
              {currentUser ? (
                <UserMenu user={currentUser} isRTL={isRTL} onLogout={handleLogout} />
              ) : (
                <button 
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl bg-gray-900 text-white font-semibold shadow-lg hover:shadow-xl hover:bg-gray-800 transform hover:scale-105 transition-all duration-300"
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm">{t('login')}</span>
                </button>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 pb-20">
        {/* Hero & Upload Section */}
        <section className="max-w-4xl mx-auto mb-12">
          <div className="text-center mb-10 space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight">
               {t('smartUpload')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
               {t('uploadSubtitle')}
            </p>
          </div>

          <div className="bg-white p-2 sm:p-4 rounded-[2rem] shadow-xl shadow-purple-100/50 border border-white/50">
            <Dropzone 
               onFilesUpload={handleFileUpload} 
               className="border-3 border-dashed border-gray-200 rounded-3xl bg-gray-50/50 min-h-[250px] sm:min-h-[300px] flex items-center justify-center hover:bg-blue-50/30 hover:border-blue-300 group cursor-pointer"
            />
          </div>
        </section>

        {/* Workspace Section - Only visible when files exist */}
        {files.length > 0 && (
          <div className="grid lg:grid-cols-12 gap-8 animate-fade-in">
            {/* Sidebar List */}
            <div className="lg:col-span-4 xl:col-span-3 space-y-4">
              <div className="flex items-center justify-between px-2">
                 <h3 className="font-bold text-gray-800 text-lg">{t('uploadedFiles')}</h3>
                 <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-lg text-xs font-bold">{files.length}</span>
              </div>
              <div className="bg-white rounded-2xl shadow-lg shadow-gray-100/50 border border-gray-100 p-4 h-[500px] lg:h-[600px]">
                <MediaList 
                  files={files} 
                  activeId={activeFileId} 
                  onSelect={setActiveFileId}
                  onDelete={handleDelete}
                  className="h-full pr-2"
                />
              </div>
            </div>

            {/* Main Stage */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
               {/* Previewer */}
               <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
                  <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                     <h3 className="text-xl font-bold text-gray-800">{t('mediaPreview')}</h3>
                     
                     {/* Analysis Mode Toggles */}
                     <div className="bg-gray-100 p-1 rounded-xl flex">
                        <button 
                           onClick={() => setAnalysisMode('basic')}
                           className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                              analysisMode === 'basic' 
                                 ? 'bg-white text-blue-600 shadow-md' 
                                 : 'text-gray-600 hover:bg-gray-200'
                           }`}
                        >
                           <Zap className="w-4 h-4" /> {t('basicAnalysis')}
                        </button>
                        <button 
                           onClick={() => setAnalysisMode('scientific')}
                           className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                              analysisMode === 'scientific' 
                                 ? 'bg-white text-green-600 shadow-md' 
                                 : 'text-gray-600 hover:bg-gray-200'
                           }`}
                        >
                           <Activity className="w-4 h-4" /> {t('scientificAnalysis')}
                        </button>
                     </div>
                  </div>

                  <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-inner aspect-video relative mb-6">
                      <MediaPreview 
                        media={activeFile} 
                        className="w-full h-full"
                      />
                  </div>

                  <div className="flex items-center justify-end">
                    <button
                      onClick={handleAnalyze}
                      disabled={isAnalyzing || !activeFile}
                      className={`
                        relative overflow-hidden px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all duration-300 w-full sm:w-auto
                        ${isAnalyzing || !activeFile
                          ? 'bg-gray-300 cursor-not-allowed opacity-70' 
                          : analysisMode === 'scientific'
                             ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:shadow-green-200 hover:-translate-y-0.5'
                             : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:shadow-purple-200 hover:-translate-y-0.5'
                        }
                      `}
                    >
                      <div className="relative z-10 flex items-center justify-center gap-2">
                        {isAnalyzing ? (
                           <>
                             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                             <span>{t('analyzing')}</span>
                           </>
                        ) : (
                           <>
                             <Brain className="w-5 h-5" />
                             <span>{analysisMode === 'scientific' ? t('startScientificAnalysis') : t('analyzeWithAI')}</span>
                           </>
                        )}
                      </div>
                    </button>
                  </div>
               </div>

               {/* Results Area */}
               {aiResults && (
                 <div className="animate-fade-in">
                    {analysisMode === 'basic' ? (
                      <>
                         <div className="flex items-center gap-2 mb-4 px-2">
                             <Sparkles className="w-5 h-5 text-purple-600" />
                             <h3 className="font-bold text-gray-800 text-lg">{t('analysisResults')}</h3>
                         </div>
                         <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-1 shadow-2xl">
                           <AIResults results={aiResults} />
                         </div>
                      </>
                    ) : (
                      aiResults.scientific && (
                         <ScientificReport 
                            analysis={aiResults.scientific} 
                            isRTL={isRTL}
                         />
                      )
                    )}
                 </div>
               )}
            </div>
          </div>
        )}

        {/* Features Grid */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 rounded-3xl shadow-lg shadow-gray-100/50 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 mt-12">
        <div className="container mx-auto px-4 text-center">
           <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-800">{t('appTitle')}</span>
           </div>
           <p className="text-gray-400 text-sm">{t('copyright')}</p>
        </div>
      </footer>

      <LoginModal 
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />
    </div>
  );
};

export default App;