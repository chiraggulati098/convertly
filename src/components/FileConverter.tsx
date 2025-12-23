import { useState, useCallback, useEffect } from 'react';
import { ArrowRight, Download, Loader2, Sparkles } from 'lucide-react';
import { DropZone } from './DropZone';
import { FormatSelector, getFileExtension } from './FormatSelector';
import { ProgressBar } from './ProgressBar';
import { Button } from '@/components/ui/button';

export function FileConverter() {
  const [file, setFile] = useState<File | null>(null);
  const [inputFormat, setInputFormat] = useState<string | null>(null);
  const [outputFormat, setOutputFormat] = useState('');
  const [isConverting, setIsConverting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleFileSelect = useCallback((selectedFile: File | null) => {
    setFile(selectedFile);
    setIsComplete(false);
    
    if (selectedFile) {
      const ext = getFileExtension(selectedFile.name);
      setInputFormat(ext);
      setOutputFormat(''); // Reset output format when new file is selected
    } else {
      setInputFormat(null);
      setOutputFormat('');
    }
  }, []);

  const handleConvert = useCallback(() => {
    if (!file) return;

    setIsConverting(true);
    setIsComplete(false);

    // TODO: Replace this timeout with real FFmpeg processing logic
    // This is where you would call your conversion library/API
    // For now, we simulate a 5-second conversion process
    setTimeout(() => {
      setIsConverting(false);
      setIsComplete(true);
    }, 5000);
  }, [file]);

  const handleDownload = useCallback(() => {
    if (!file) return;

    // TODO: Replace with actual converted file download
    // This creates a 0KB placeholder file with the selected extension
    const originalName = file.name.replace(/\.[^/.]+$/, '');
    const newFileName = `${originalName}.${outputFormat}`;
    
    const blob = new Blob([], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = newFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [file, outputFormat]);

  const canConvert = file && outputFormat && !isConverting && !isComplete;

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="bg-card rounded-3xl shadow-xl border border-border p-6 md:p-8 space-y-6">
        {/* Drop Zone */}
        <DropZone
          file={file}
          onFileSelect={handleFileSelect}
          disabled={isConverting}
        />

        {/* Format Selector - only shown after file is uploaded */}
        <FormatSelector
          inputFormat={inputFormat}
          value={outputFormat}
          onChange={setOutputFormat}
          disabled={isConverting}
        />

        {/* Progress Bar */}
        {isConverting && (
          <ProgressBar isConverting={isConverting} duration={5000} />
        )}

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          {!isComplete ? (
            <Button
              variant="convert"
              size="lg"
              onClick={handleConvert}
              disabled={!canConvert}
              className="w-full"
            >
              {isConverting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Converting...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Convert File
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
          ) : (
            <Button
              variant="success"
              size="lg"
              onClick={handleDownload}
              className="w-full animate-fade-in"
            >
              <Download className="w-5 h-5" />
              Download {outputFormat.toUpperCase()}
            </Button>
          )}

          {isComplete && (
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                setFile(null);
                setIsComplete(false);
              }}
              className="w-full"
            >
              Convert Another File
            </Button>
          )}
        </div>
      </div>

      {/* Info Text */}
      <p className="text-center text-sm text-muted-foreground mt-6">
        Your files are processed locally and never leave your device.
      </p>
    </div>
  );
}
