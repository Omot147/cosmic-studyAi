import React, { useState, useRef } from 'react';
import { Upload, FileText, Image, FileCode, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { createQuizFromFile } from './QuizEngine';

export default function FileUploader({ onQuizGenerated }) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStatus, setScanStatus] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [numQuestions, setNumQuestions] = useState(5);
  
  const fileInputRef = useRef(null);

  const scanStates = [
    { progress: 15, msg: "Initializing Scanning Matrix..." },
    { progress: 38, msg: "Analyzing Document Structure & OCR Grid..." },
    { progress: 62, msg: "Extracting Key Semantic Terms & Glossary..." },
    { progress: 85, msg: "Synthesizing Aether-AI Multiple Choice Questions..." },
    { progress: 100, msg: "Quiz Compilation Complete! Launching Sandbox..." }
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = async (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);
    setScanning(true);
    setScanProgress(5);
    setScanStatus("Initializing scanning matrix...");

    const extension = selectedFile.name.split('.').pop().toLowerCase();
    const textExtensions = ['txt', 'md', 'json', 'csv', 'js', 'html', 'css'];
    
    try {
      let extractedText = "";

      if (textExtensions.includes(extension)) {
        // Plain text files
        setScanStatus("Reading text stream...");
        setScanProgress(30);
        const text = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target.result);
          reader.onerror = (err) => reject(err);
          reader.readAsText(selectedFile);
        });
        setScanProgress(70);
        setScanStatus("Analyzing keywords & definitions...");
        extractedText = text;

      } else if (extension === 'pdf') {
        // PDF parsing using Mozilla PDF.js
        if (!window.pdfjsLib) {
          throw new Error("PDF.js library failed to initialize.");
        }
        setScanStatus("Loading PDF buffer...");
        setScanProgress(20);
        
        const arrayBuffer = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target.result);
          reader.onerror = (err) => reject(err);
          reader.readAsArrayBuffer(selectedFile);
        });
        
        setScanStatus("Unlocking document structure...");
        setScanProgress(40);
        
        const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let pdfText = "";
        
        for (let i = 1; i <= pdf.numPages; i++) {
          setScanStatus(`Extracting text from PDF page ${i} of ${pdf.numPages}...`);
          setScanProgress(Math.round(40 + (i / pdf.numPages) * 50));
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items.map(item => item.str).join(" ");
          pdfText += pageText + "\n";
        }
        
        extractedText = pdfText;

      } else if (extension === 'docx') {
        // Word DOCX parsing using Mammoth.js
        if (!window.mammoth) {
          throw new Error("Mammoth.browser.js failed to initialize.");
        }
        setScanStatus("Reading binary array buffer...");
        setScanProgress(25);
        
        const arrayBuffer = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target.result);
          reader.onerror = (err) => reject(err);
          reader.readAsArrayBuffer(selectedFile);
        });
        
        setScanStatus("Translating Word structure elements...");
        setScanProgress(60);
        
        const result = await window.mammoth.extractRawText({ arrayBuffer });
        extractedText = result.value;

      } else if (['png', 'jpg', 'jpeg', 'webp'].includes(extension)) {
        // Image OCR using Tesseract.js
        if (!window.Tesseract) {
          throw new Error("Tesseract.js OCR engine failed to load.");
        }
        setScanStatus("Starting Tesseract OCR neural matrix...");
        setScanProgress(15);
        
        const result = await window.Tesseract.recognize(
          selectedFile,
          'eng',
          {
            logger: (m) => {
              if (m.status === 'recognizing text') {
                setScanStatus(`Neural OCR: ${Math.round(m.progress * 100)}% complete`);
                setScanProgress(Math.round(20 + m.progress * 70));
              }
            }
          }
        );
        extractedText = result.data.text;
      } else {
        throw new Error("Unsupported format uploaded.");
      }

      // Finish scanning and generate quiz
      setScanProgress(95);
      setScanStatus("Synthesizing multiple choice study questions...");
      
      setTimeout(() => {
        const quiz = createQuizFromFile(selectedFile.name, extractedText, difficulty, numQuestions);
        setScanProgress(100);
        setScanning(false);
        onQuizGenerated(quiz);
      }, 1000);

    } catch (err) {
      console.error(err);
      setScanStatus(`Extraction failed: ${err.message || err}`);
      setScanProgress(0);
      setTimeout(() => {
        setScanning(false);
        alert(`Failed to extract text from file: ${err.message || 'Unknown error'}`);
      }, 2500);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current.click();
  };

  const getFileIcon = (fileName) => {
    if (!fileName) return <Upload size={40} className="text-indigo-400" />;
    const ext = fileName.split('.').pop().toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) {
      return <Image size={40} style={{ color: 'var(--neon-pink)' }} />;
    }
    if (['json', 'js', 'html', 'css'].includes(ext)) {
      return <FileCode size={40} style={{ color: 'var(--neon-emerald)' }} />;
    }
    return <FileText size={40} style={{ color: 'var(--neon-indigo)' }} />;
  };

  return (
    <div className="glass-panel" style={{ padding: '30px', position: 'relative' }}>
      <h2 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Upload size={20} style={{ color: 'var(--neon-violet)' }} />
        AI Study Material Scanned Sandbox
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '25px' }}>
        Upload notes, text documents, or reference images. Our local AI will analyze the content and generate customized study quizzes instantly.
      </p>

      {scanning ? (
        /* SCANNING INTERFACE OVERLAY */
        <div className="uploader-box" style={{ padding: '50px 30px', textAlign: 'center', minHeight: '260px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          <div className="scan-grid"></div>
          <div className="scanning-overlay">
            <div className="scan-laser"></div>
          </div>
          
          <RefreshCw size={40} className="floating" style={{ color: 'var(--neon-violet)', marginBottom: '20px', animation: 'spin 4s linear infinite' }} />
          
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '10px', color: '#fff', zIndex: 5 }}>
            Scanning File: <span style={{ color: 'var(--neon-pink)' }}>{file?.name}</span>
          </h3>

          {/* Glowing Progress bar */}
          <div style={{ width: '80%', maxWidth: '400px', height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '10px', margin: '15px 0', overflow: 'hidden', position: 'relative', zIndex: 5 }}>
            <div style={{ width: `${scanProgress}%`, height: '100%', background: 'linear-gradient(90deg, var(--neon-violet), var(--neon-pink))', transition: 'width 0.4s ease-out', boxShadow: '0 0 10px var(--neon-violet)' }} />
          </div>

          <span style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--neon-violet)', marginBottom: '8px', zIndex: 5 }}>
            {scanProgress}%
          </span>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', zIndex: 5, fontStyle: 'italic' }}>
            {scanStatus}
          </p>
        </div>
      ) : (
        /* DEFAULT UPLOAD ZONE */
        <div>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '20px' }}>
            {/* Question count selector */}
            <div style={{ flex: '1', minWidth: '150px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '8px' }}>
                QUIZ QUESTIONS QUANTITY
              </label>
              <select 
                className="auth-input" 
                style={{ paddingLeft: '15px', background: 'rgba(255,255,255,0.04)', color: '#fff', cursor: 'pointer' }}
                value={numQuestions}
                onChange={(e) => setNumQuestions(Number(e.target.value))}
              >
                <option value="5" style={{ background: 'var(--bg-space-light)' }}>5 Questions</option>
                <option value="10" style={{ background: 'var(--bg-space-light)' }}>10 Questions</option>
                <option value="25" style={{ background: 'var(--bg-space-light)' }}>25 Questions (Midterm)</option>
                <option value="50" style={{ background: 'var(--bg-space-light)' }}>50 Questions (Final Exam)</option>
              </select>
            </div>

            {/* Difficulty selector */}
            <div style={{ flex: '1', minWidth: '150px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '8px' }}>
                INTELLECTUAL DIFFICULTY
              </label>
              <select 
                className="auth-input" 
                style={{ paddingLeft: '15px', background: 'rgba(255,255,255,0.04)', color: '#fff', cursor: 'pointer' }}
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="easy" style={{ background: 'var(--bg-space-light)' }}>Easy Mode</option>
                <option value="medium" style={{ background: 'var(--bg-space-light)' }}>Medium (Scholar)</option>
                <option value="hard" style={{ background: 'var(--bg-space-light)' }}>Hard (Professor)</option>
              </select>
            </div>
          </div>

          <form 
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onSubmit={(e) => e.preventDefault()}
          >
            <input 
              ref={fileInputRef}
              type="file" 
              style={{ display: 'none' }} 
              multiple={false}
              onChange={handleChange}
              accept=".txt,.md,.pdf,.json,.csv,.png,.jpg,.jpeg,.webp,.docx"
            />
            
            <div 
              className={`uploader-box ${dragActive ? 'drag-active' : ''}`}
              onClick={onButtonClick}
              style={{ padding: '40px 20px', textAlign: 'center', minHeight: '200px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}
            >
              <div style={{ background: 'rgba(255,255,255,0.04)', padding: '16px', borderRadius: '50%', marginBottom: '15px', border: '1px solid rgba(255,255,255,0.05)', display: 'inline-flex' }}>
                <Upload size={32} style={{ color: 'var(--neon-violet)' }} />
              </div>
              <p style={{ fontWeight: '600', fontSize: '1rem', marginBottom: '8px' }}>
                Drag and drop study files here, or <span style={{ color: 'var(--neon-violet)', textDecoration: 'underline' }}>browse</span>
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', maxWidth: '350px', margin: '0 auto' }}>
                Supports documents (.pdf, .txt, .md, .docx, .json, .csv) & images (.png, .jpg, .webp) up to 25MB
              </p>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
