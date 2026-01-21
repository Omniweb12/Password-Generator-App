import React, { useState, useEffect, useCallback } from 'react';
import { 
  Copy, 
  RefreshCw, 
  ShieldCheck, 
  Settings, 
  History as HistoryIcon, 
  Sparkles, 
  Check,
  BrainCircuit,
  Lock,
  Trash2
} from 'lucide-react';
import { PasswordOptions, PasswordHistoryItem, GenerationMode } from './types';
import { generateSecurePassword, calculateStrength } from './utils';
import { generateAIPassphrases } from './services/geminiService';
import { StrengthMeter } from './components/PasswordStrength';
import { Toggle, Button, Slider } from './components/UIComponents';

const MAX_HISTORY = 10;

const App: React.FC = () => {
  // State
  const [password, setPassword] = useState<string>('');
  const [mode, setMode] = useState<GenerationMode>('standard');
  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [history, setHistory] = useState<PasswordHistoryItem[]>([]);
  const [copied, setCopied] = useState<boolean>(false);
  const [loadingAI, setLoadingAI] = useState<boolean>(false);
  const [aiTheme, setAiTheme] = useState<string>('');
  const [notification, setNotification] = useState<string | null>(null);

  // Initialize
  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  // Helper to add to history
  const addToHistory = (pwd: string, source: 'Algo' | 'AI') => {
    const newItem: PasswordHistoryItem = {
      password: pwd,
      timestamp: Date.now(),
      strength: calculateStrength(pwd),
      source
    };
    setHistory(prev => [newItem, ...prev].slice(0, MAX_HISTORY));
  };

  // Generation Handler
  const handleGenerate = useCallback(async () => {
    if (mode === 'standard') {
      const newPassword = generateSecurePassword(options);
      setPassword(newPassword);
      addToHistory(newPassword, 'Algo');
    } else {
      if (!process.env.API_KEY) {
        showNotification("API Key missing for AI generation.");
        return;
      }
      setLoadingAI(true);
      try {
        const theme = aiTheme.trim() || "Technology";
        const newPassword = await generateAIPassphrases(theme);
        setPassword(newPassword);
        addToHistory(newPassword, 'AI');
      } catch (error) {
        console.error(error);
        showNotification("Failed to generate AI password. Try again.");
      } finally {
        setLoadingAI(false);
      }
    }
  }, [mode, options, aiTheme]);

  const copyToClipboard = async (text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      showNotification("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      showNotification("Failed to copy.");
    }
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 p-4 md:p-8 font-sans selection:bg-brand-500 selection:text-white">
      
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-brand-600/20 rounded-lg border border-brand-500/30">
            <ShieldCheck className="w-8 h-8 text-brand-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">C Password Generator</h1>
            <p className="text-slate-400 text-sm">Professional Security Tool</p>
          </div>
        </div>
        
        <div className="hidden sm:block text-right">
           <span className="text-xs md:text-sm font-medium text-brand-400/80 border border-brand-900/50 bg-brand-900/10 px-3 py-1.5 rounded-full tracking-wide">
             Advanced Programming - CSML1 Project
           </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Generator Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Password Display Card */}
          <div className="bg-dark-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-600 to-emerald-400"></div>
            
            <div className="mb-2 flex justify-between items-center">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Generated Secure Password</span>
              {mode === 'ai' && <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30 flex items-center gap-1"><BrainCircuit size={12}/> AI Generated</span>}
            </div>

            <div className="relative">
              <div 
                className="bg-dark-950/50 border border-slate-700/50 rounded-xl p-6 min-h-[5rem] flex items-center break-all transition-all hover:border-slate-600"
              >
                {loadingAI ? (
                  <div className="flex items-center gap-2 text-slate-400 animate-pulse">
                    <Sparkles className="w-5 h-5" />
                    <span>Consulting Gemini AI...</span>
                  </div>
                ) : (
                  <p className="text-3xl md:text-4xl font-mono text-white font-medium tracking-wide">
                    {password}
                  </p>
                )}
              </div>

              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                <button 
                  onClick={() => copyToClipboard(password)}
                  className={`p-3 rounded-lg transition-all duration-200 ${copied ? 'bg-brand-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'}`}
                  title="Copy to Clipboard"
                >
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
                <button 
                  onClick={handleGenerate}
                  disabled={loadingAI}
                  className="p-3 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-50"
                  title="Generate New"
                >
                  <RefreshCw size={20} className={loadingAI ? 'animate-spin' : ''} />
                </button>
              </div>
            </div>

            <div className="mt-6">
              <StrengthMeter password={password} />
            </div>
          </div>

          {/* Controls Card */}
          <div className="bg-dark-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-4">
              <Settings className="w-5 h-5 text-brand-500" />
              <h2 className="text-lg font-semibold text-white">Configuration</h2>
            </div>

            {/* Mode Switcher */}
            <div className="flex bg-dark-950 p-1 rounded-xl mb-8 border border-slate-800 w-full md:w-fit">
              <button
                onClick={() => setMode('standard')}
                className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'standard' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Standard
              </button>
              <button
                onClick={() => setMode('ai')}
                className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${mode === 'ai' ? 'bg-purple-900/30 text-purple-300 shadow-sm border border-purple-500/20' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <Sparkles size={14} />
                AI Passphrase
              </button>
            </div>

            {mode === 'standard' ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <Slider 
                  label="Password Length"
                  value={options.length} 
                  min={8} 
                  max={64} 
                  onChange={(v) => setOptions({...options, length: v})} 
                />
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Toggle 
                    label="Uppercase (A-Z)" 
                    checked={options.uppercase} 
                    onChange={(c) => setOptions({...options, uppercase: c})} 
                  />
                  <Toggle 
                    label="Lowercase (a-z)" 
                    checked={options.lowercase} 
                    onChange={(c) => setOptions({...options, lowercase: c})} 
                  />
                  <Toggle 
                    label="Numbers (0-9)" 
                    checked={options.numbers} 
                    onChange={(c) => setOptions({...options, numbers: c})} 
                  />
                  <Toggle 
                    label="Symbols (!@#$)" 
                    checked={options.symbols} 
                    onChange={(c) => setOptions({...options, symbols: c})} 
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Passphrase Context / Theme
                  </label>
                  <input 
                    type="text" 
                    value={aiTheme}
                    onChange={(e) => setAiTheme(e.target.value)}
                    placeholder="e.g. 'Space Exploration', 'Coffee', 'Cyberpunk'"
                    className="w-full bg-dark-950 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  />
                  <p className="text-xs text-slate-500 mt-2">
                    Gemini AI will generate a cryptographically strong, memorable passphrase based on this theme.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-slate-800">
               <Button onClick={handleGenerate} fullWidth variant={mode === 'ai' ? 'secondary' : 'primary'}>
                  {mode === 'ai' ? 'Generate with AI' : 'Generate Password'}
               </Button>
            </div>
          </div>
        </div>

        {/* History Column */}
        <div className="lg:col-span-1">
          <div className="bg-dark-900 border border-slate-800 rounded-2xl p-6 shadow-lg h-full max-h-[600px] flex flex-col">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <HistoryIcon className="w-5 h-5 text-slate-400" />
                <h2 className="text-lg font-semibold text-white">History</h2>
              </div>
              {history.length > 0 && (
                <button 
                  onClick={clearHistory}
                  className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
                >
                  <Trash2 size={12} /> Clear
                </button>
              )}
            </div>

            <div className="space-y-3 overflow-y-auto pr-1 flex-1 custom-scrollbar">
              {history.length === 0 ? (
                <div className="text-center py-10 text-slate-600">
                  <Lock className="w-8 h-8 mx-auto mb-2 opacity-20" />
                  <p className="text-sm">No passwords generated yet.</p>
                </div>
              ) : (
                history.map((item, idx) => (
                  <div key={`${item.timestamp}-${idx}`} className="group bg-dark-950 border border-slate-800 rounded-lg p-3 hover:border-brand-500/30 transition-all">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded border ${item.source === 'AI' ? 'bg-purple-900/20 text-purple-400 border-purple-500/20' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
                          {item.source}
                        </span>
                        <span className="text-xs text-slate-500">
                          {new Date(item.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${item.strength.color}`}></div>
                    </div>
                    <div className="font-mono text-sm text-slate-300 break-all mb-2 truncate">
                      {item.password}
                    </div>
                    <button 
                      onClick={() => copyToClipboard(item.password)}
                      className="w-full py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors flex items-center justify-center gap-2"
                    >
                      <Copy size={12} /> Copy
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </main>

      {/* Notification Toast */}
      {notification && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-brand-600 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300 z-50">
          <Check size={18} />
          <span className="font-medium text-sm">{notification}</span>
        </div>
      )}
    </div>
  );
};

export default App;