import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FormatSelectorProps {
  inputFormat: string | null;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

type FormatCategory = 'video' | 'audio' | 'image' | 'document';

interface FormatOption {
  value: string;
  label: string;
  category: FormatCategory;
}

const allFormats: FormatOption[] = [
  { value: 'mp4', label: 'MP4', category: 'video' },
  { value: 'webm', label: 'WebM', category: 'video' },
  { value: 'avi', label: 'AVI', category: 'video' },
  { value: 'mov', label: 'MOV', category: 'video' },
  { value: 'mp3', label: 'MP3', category: 'audio' },
  { value: 'wav', label: 'WAV', category: 'audio' },
  { value: 'ogg', label: 'OGG', category: 'audio' },
  { value: 'flac', label: 'FLAC', category: 'audio' },
  { value: 'png', label: 'PNG', category: 'image' },
  { value: 'jpg', label: 'JPG', category: 'image' },
  { value: 'webp', label: 'WebP', category: 'image' },
  { value: 'gif', label: 'GIF', category: 'image' },
  { value: 'pdf', label: 'PDF', category: 'document' },
  { value: 'docx', label: 'DOCX', category: 'document' },
  { value: 'txt', label: 'TXT', category: 'document' },
];

// Map file extensions to categories
const extensionToCategory: Record<string, FormatCategory> = {
  // Video
  mp4: 'video', webm: 'video', avi: 'video', mov: 'video', mkv: 'video', flv: 'video', wmv: 'video',
  // Audio
  mp3: 'audio', wav: 'audio', ogg: 'audio', flac: 'audio', aac: 'audio', m4a: 'audio', wma: 'audio',
  // Image
  png: 'image', jpg: 'image', jpeg: 'image', webp: 'image', gif: 'image', bmp: 'image', svg: 'image', tiff: 'image',
  // Document
  pdf: 'document', docx: 'document', doc: 'document', txt: 'document', rtf: 'document', odt: 'document',
};

function getOutputFormats(inputFormat: string | null): FormatOption[] {
  if (!inputFormat) return [];
  
  const ext = inputFormat.toLowerCase();
  const category = extensionToCategory[ext];
  
  if (!category) {
    // Unknown format - show all options
    return allFormats;
  }
  
  // Return formats of the same category, excluding the input format
  return allFormats
    .filter(f => f.category === category && f.value !== ext);
}

const categoryLabels: Record<FormatCategory, string> = {
  video: 'Video',
  audio: 'Audio',
  image: 'Image',
  document: 'Document',
};

export function FormatSelector({ inputFormat, value, onChange, disabled }: FormatSelectorProps) {
  const availableFormats = getOutputFormats(inputFormat);
  
  if (!inputFormat || availableFormats.length === 0) {
    return null;
  }

  const category = extensionToCategory[inputFormat.toLowerCase()];
  const categoryLabel = category ? categoryLabels[category] : 'File';

  return (
    <div className="w-full animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <label className="block text-sm font-medium text-muted-foreground">
          Convert to
        </label>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
          {inputFormat.toUpperCase()} → {categoryLabel}
        </span>
      </div>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger className="w-full h-12 text-base bg-background border-border">
          <SelectValue placeholder="Select output format" />
        </SelectTrigger>
        <SelectContent className="bg-popover border-border">
          {availableFormats.map((format) => (
            <SelectItem 
              key={format.value} 
              value={format.value}
              className="cursor-pointer"
            >
              <span className="font-medium">{format.label}</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function getFileExtension(filename: string): string | null {
  const parts = filename.split('.');
  if (parts.length < 2) return null;
  return parts[parts.length - 1].toLowerCase();
}
