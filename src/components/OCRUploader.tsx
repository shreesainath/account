import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Tesseract from 'tesseract.js';
import * as pdfjsLib from 'pdfjs-dist';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { Upload, FileText, Image } from 'lucide-react';

interface OCRResult {
  text: string;
  confidence: number;
}

interface OCRUploaderProps {
  onTextExtracted: (text: string) => void;
}

export const OCRUploader: React.FC<OCRUploaderProps> = ({ onTextExtracted }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<OCRResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const processImage = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      Tesseract.recognize(file, 'eng', {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            setProgress(Math.round(m.progress * 100));
          }
        }
      }).then(({ data: { text, confidence } }) => {
        setResult({ text, confidence });
        resolve(text);
      }).catch(reject);
    });
  };

  const processPDF = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const viewport = page.getViewport({ scale: 2.0 });
      
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d')!;
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      await page.render({ canvasContext: context, viewport }).promise;
      
      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob(resolve as BlobCallback, 'image/png');
      });

      const text = await processImage(blob as File);
      fullText += text + '\n';
      
      setProgress(Math.round((pageNum / pdf.numPages) * 100));
    }

    return fullText;
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setIsProcessing(true);
    setError(null);
    setProgress(0);

    try {
      let extractedText = '';

      if (file.type === 'application/pdf') {
        extractedText = await processPDF(file);
      } else if (file.type.startsWith('image/')) {
        extractedText = await processImage(file);
      } else {
        throw new Error('Unsupported file type');
      }

      onTextExtracted(extractedText);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'OCR processing failed');
    } finally {
      setIsProcessing(false);
      setProgress(0);
    }
  }, [onTextExtracted]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.bmp'],
      'application/pdf': ['.pdf']
    },
    multiple: false,
    disabled: isProcessing
  });

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          OCR Document Scanner
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
            ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}
            ${isProcessing ? 'cursor-not-allowed opacity-50' : 'hover:border-blue-400'}
          `}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-2">
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
                <p>Processing document...</p>
                <Progress value={progress} className="w-full mt-2" />
                <p className="text-sm text-gray-500">{progress}%</p>
              </>
            ) : (
              <>
                <Upload className="h-8 w-8 text-gray-400" />
                <p>Drop files here or click to upload</p>
                <p className="text-sm text-gray-500">
                  Supports images (PNG, JPG) and PDF files
                </p>
              </>
            )}
          </div>
        </div>

        {error && (
          <Alert className="mt-4">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {result && (
          <div className="mt-4 p-3 bg-gray-50 rounded">
            <p className="text-sm font-medium">
              Confidence: {Math.round(result.confidence)}%
            </p>
            <div className="mt-2 max-h-32 overflow-y-auto">
              <p className="text-sm whitespace-pre-wrap">{result.text}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
